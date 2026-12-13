///|
fn main {
  let g = @js.globalThis
  for
    k in [
      "usageLoadGeneration", "requestLoadGeneration", "requestDetailGeneration",
      "requestReviewGeneration",
    ] {
    set(k, arg(0))
  }
  for
    k in [
      "requestPageSnapshot", "requestSelectedDetail", "requestDetailObservedAt",
      "requestCollectionUI", "requestReviewPending", "requestSubsetUI", "requestAnnotationUI",
      "requestComparisonUI",
    ] {
    set(k, nil())
  }
  for
    k in [
      "requestListLoading", "requestDetailLoading", "requestReviewMergeConfirmed",
      "requestSubsetIncludeSummary",
    ] {
    set(k, arg(false))
  }
  for
    k in [
      "requestSubsetSearch", "requestAnnotationSummary", "requestAnnotationId", "requestComparisonBaseline",
      "requestComparisonCandidate",
    ] {
    set(k, arg(""))
  }
  set("requestComparisonDifferencesOnly", arg(true))
  set("requestCollection", array())
  set("requestSubsetIds", js_set())
  set("requestAnnotationNotes", js_map())
  set(
    "requestCollectionMessage",
    arg(
      "Choose Details, then Keep selected metadata. Collection stays in this tab until reload.",
    ),
  )
  review_message(
    "Save a review to resume later. Choose a saved review, then explicitly open it to replace this tab’s collection or merge it into the current investigation.",
  )
  g.set_with_string("renderStack", stack)
  g.set_with_string("renderStackError", stack_error)
  g.set_with_string("usageQueryParams", params)
  g.set_with_string("trendLabel", trend_label)
  g.set_with_string("renderTrends", trends)
  g.set_with_string("estimateSummary", estimate_summary)
  g.set_with_string("updateTotals", totals)
  g.set_with_string("updateUsageMetrics", metrics)
  g.set_with_string("loadUsageExplorer", load_metrics)
  g.set_with_string("initRequestAppSelect", init_app)
  g.set_with_string("readRequestQuery", read_query)
  g.set_with_string("requestTime", request_time)
  g.set_with_string("localRequestTime", local_time)
  g.set_with_string("requestQueryDescription", description)
  g.set_with_string("requestValue", request_value)
  g.set_with_string("requestMeasure", measure)
  g.set_with_string("unsentRoute", unsent)
  g.set_with_string("requestResult", result)
  g.set_with_string("requestScenario", scenario)
  g.set_with_string("requestAdvice", advice)
  g.set_with_string("requestEstimate", estimate)
  g.set_with_string("billingLabel", billing)
  g.set_with_string("previousAttempts", attempts)
  g.set_with_string("requestStage", fn(row : Value) {
    fallback(arg(stage(row)), nil())
  })
  g.set_with_string("requestRouteFields", fn(row : Value) {
    pairs(route_fields(row))
  })
  g.set_with_string("requestEvidence", fn(row : Value) { pairs(evidence(row)) })
  g.set_with_string("requestSafeFields", fn(row : Value) { pairs(safe(row)) })
  g.set_with_string("requestDetailMarkup", detail_markup)
  g.set_with_string("renderRequestDetail", render_detail)
  g.set_with_string("updateRequestControls", controls)
  g.set_with_string("clearRequestSelection", clear_selection)
  g.set_with_string("modelMatchHint", hint)
  g.set_with_string("renderLogs", render_logs)
  g.set_with_string("loadRequestExplorer", load_requests)
  g.set_with_string("ensureRequestExplorer", ensure_requests)
  g.set_with_string("setExtraFilters", extra_filters)
  g.set_with_string("openProviderRequests", open_provider)
  g.set_with_string("applyRequestFilters", apply_filters)
  g.set_with_string("changeRequestPage", change_page)
  g.set_with_string("selectRequestDetail", select_detail)
  g.set_with_string("requestCsvCell", fn(v : Value) { csv_cell(string(v)) })
  g.set_with_string("requestPageCsv", page_csv)
  g.set_with_string("requestDetailReport", report)
  g.set_with_string("downloadRequestExport", export_request)
  g.set_with_string("requestCollectionCsv", collection_csv)
  g.set_with_string("keepRequestObservation", keep)
  g.set_with_string("removeRequestObservation", remove)
  g.set_with_string("clearRequestCollection", clear_collection)
  g.set_with_string("downloadRequestCollection", download_collection)
  g.set_with_string("requestObservationSource", source)
  g.set_with_string("requestReviewJson", review_json)
  g.set_with_string("serializeRequestReview", serialize)
  g.set_with_string("downloadRequestReview", download_review)
  g.set_with_string("parseRequestReview", parse_review)
  g.set_with_string("stageRequestReview", stage_review)
  g.set_with_string("cancelRequestReview", cancel_review)
  g.set_with_string("openRequestReview", open_review)
  g.set_with_string("requestReviewMergePlan", merge_plan)
  g.set_with_string("renderRequestReviewMerge", render_merge)
  g.set_with_string("mergeRequestReview", merge_review)
  g.set_with_string("resetRequestSubset", reset_subset)
  g.set_with_string("filteredRequestObservations", filtered)
  g.set_with_string("requestSubsetJson", subset_json)
  g.set_with_string("renderRequestSubset", render_subset)
  g.set_with_string("renderRequestCollection", render_collection)
  g.set_with_string("renderRequestCollectionList", render_list)
  g.set_with_string("requestAnnotationDocument", annotation_document)
  g.set_with_string("changeRequestAnnotation", change_annotation)
  g.set_with_string("requestInvestigationReport", investigation)
  g.set_with_string("downloadRequestInvestigation", download_investigation)
  g.set_with_string("renderRequestAnnotations", render_annotations)
  g.set_with_string("requestComparisonNumber", comparison_number)
  g.set_with_string("requestComparisonRows", comparison_rows)
  g.set_with_string("renderRequestComparison", render_comparison)
}
