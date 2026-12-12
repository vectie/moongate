///|
priv struct ProviderLimitConfig {
  daily_limit_usd : String?
  monthly_limit_usd : String?
}

///|
fn ProviderLimitConfig::new(
  daily_limit_usd~ : String? = None,
  monthly_limit_usd~ : String? = None,
) -> ProviderLimitConfig {
  { daily_limit_usd, monthly_limit_usd, }
}

///|
// Missing mode means pre-existing policy-only enforcement. Explicit warn/stop
// mean the same thing on every route, including the final retry permit.
fn ProviderRouteTarget::limit_mode(self : ProviderRouteTarget) -> String {
  match self.settings_config {
    Some({ "limitMode": String("warn"), .. }) => "warn"
    Some({ "limitMode": String("stop"), .. }) => "stop"
    _ => "policy"
  }
}

///|
priv struct PeriodSpend {
  mut daily : Int64
  mut monthly : Int64
}

///|
priv struct BudgetWindow {
  today : String
  month : String
  spend : Map[String, PeriodSpend]
  mut has_imports : Bool
}

///|
fn BudgetWindow::add(
  self : BudgetWindow,
  app : String,
  id : String,
  day : String,
  cost : Int64,
) -> Unit {
  if cost == 0L || !day.has_prefix(self.month) {
    return
  }
  let key = provider_routing_key(app, id)
  let row = self.spend.get(key).unwrap_or({ daily: 0L, monthly: 0L, })
  row.monthly += cost
  if day == self.today {
    row.daily += cost
  }
  self.spend[key] = row
}

///|
fn TrafficStats::update_spend(self : TrafficStats, log : RequestLog) -> Unit {
  guard self.budget is Some(window) else { return }
  // A proxy can supersede a retained session import (and vice versa).
  if window.has_imports ||
    request_log_is_session_import_source(request_log_data_source(log)) {
    self.budget = None
  } else {
    window.add(
      log.app_type,
      log.provider_id,
      trend_local_day_key(log.created_at),
      request_log_total_cost_nano(log),
    )
  }
}

///|
fn TrafficStats::spend(
  self : TrafficStats,
  app : String,
  id : String,
  now : Int32,
) -> PeriodSpend {
  let today = trend_local_day_key(now)
  let window = match self.budget {
    Some(window) if window.today == today => window
    _ => {
      let window : BudgetWindow = {
        today,
        month: today[:7].to_owned(),
        spend: {},
        has_imports: false,
      }
      for row in self.daily_rollups {
        window.add(row.app_type, row.provider_id, row.date, row.total_cost_nano)
      }
      for log in self.request_logs {
        if request_log_is_session_import_source(request_log_data_source(log)) {
          window.has_imports = true
        }
        if self.request_log_is_effective(log) {
          window.add(
            log.app_type,
            log.provider_id,
            trend_local_day_key(log.created_at),
            request_log_total_cost_nano(log),
          )
        }
      }
      self.budget = Some(window)
      window
    }
  }
  window.spend
  .get(provider_routing_key(app, id))
  .unwrap_or({ daily: 0L, monthly: 0L, })
}

///|
fn PeriodSpend::exceeded(
  self : PeriodSpend,
  config : ProviderLimitConfig,
) -> Bool {
  limit_exceeded(
    self.daily,
    config.daily_limit_usd.map(s => parse_decimal_scaled(s, NANO_USD_SCALE)),
  ) ||
  limit_exceeded(
    self.monthly,
    config.monthly_limit_usd.map(s => parse_decimal_scaled(s, NANO_USD_SCALE)),
  )
}

///|
fn ProviderRouter::over_budget(
  self : ProviderRouter,
  provider : ProviderRouteTarget,
) -> Bool {
  guard provider_limit_config_from_settings(provider.settings_config)
    is Some(config) else {
    return false
  }
  self.stats
  .spend(provider.app_type, provider.provider_id, trend_now_seconds())
  .exceeded(config)
}

///|
fn ProviderRouter::budget_blocks(
  self : ProviderRouter,
  provider : ProviderRouteTarget,
  policy~ : Bool = false,
) -> Bool {
  match provider.limit_mode() {
    "warn" => false
    "stop" => self.over_budget(provider)
    _ => policy && self.over_budget(provider)
  }
}

///|
fn ProviderRouter::provider_limit_monitor_counts(
  self : ProviderRouter,
) -> (Int32, Int32) {
  let mut configured = 0
  let mut exceeded = 0
  for providers in self.providers.values() {
    for provider in providers.values() {
      if provider_limit_config_from_settings(provider.settings_config)
        is Some(_) {
        configured += 1
        if self.over_budget(provider) {
          exceeded += 1
        }
      }
    }
  }
  (configured, exceeded)
}

///|
fn TrafficStats::provider_limit_status_json(
  self : TrafficStats,
  provider_id : String,
  app_type : String,
  daily_limit_usd~ : String? = None,
  monthly_limit_usd~ : String? = None,
  now_ts~ : Int32? = None,
) -> Json {
  let daily_limit = daily_limit_usd
  let monthly_limit = monthly_limit_usd
  let spend = self.spend(
    app_type,
    provider_id,
    now_ts.unwrap_or(trend_now_seconds()),
  )
  let daily_usage_nano = spend.daily
  let monthly_usage_nano = spend.monthly
  let daily_limit_nano = daily_limit.map(fn(limit) {
    parse_decimal_scaled(limit, NANO_USD_SCALE)
  })
  let monthly_limit_nano = monthly_limit.map(fn(limit) {
    parse_decimal_scaled(limit, NANO_USD_SCALE)
  })
  Json({
    "providerId": Json::string(provider_id),
    "dailyUsage": Json::string(format_nano_usd_fixed_6(daily_usage_nano)),
    "dailyLimit": optional_limit_json(daily_limit_nano),
    "dailyExceeded": Json::boolean(
      limit_exceeded(daily_usage_nano, daily_limit_nano),
    ),
    "monthlyUsage": Json::string(format_nano_usd_fixed_6(monthly_usage_nano)),
    "monthlyLimit": optional_limit_json(monthly_limit_nano),
    "monthlyExceeded": Json::boolean(
      limit_exceeded(monthly_usage_nano, monthly_limit_nano),
    ),
  })
}

///|
fn optional_limit_json(limit : Int64?) -> Json {
  match limit {
    Some(value) =>
      Json::string(
        if value % 10000000L == 0L {
          format_nano_usd_fixed_2(value)
        } else {
          format_nano_usd_fixed_6(value)
        },
      )
    None => Json::null()
  }
}

///|
fn limit_exceeded(usage : Int64, limit : Int64?) -> Bool {
  match limit {
    Some(value) => usage >= value
    None => false
  }
}

///|
fn format_nano_usd_fixed_2(nano : Int64) -> String {
  let negative = nano < 0L
  let absolute = if negative { 0L - nano } else { nano }
  let cents = divide_rounded(absolute, 10_000_000L)
  let whole = cents / 100L
  let fraction = cents % 100L
  let sign = if negative { "-" } else { "" }
  "\{sign}\{whole}.\{left_pad_zeroes(fraction.to_string(), 2)}"
}
