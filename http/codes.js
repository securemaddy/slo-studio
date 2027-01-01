const registry = [
 [
  100,
  "Continue",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.2.1"
 ],
 [
  101,
  "Switching Protocols",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.2.2"
 ],
 [
  102,
  "Processing",
  "https://www.rfc-editor.org/rfc/rfc2518.html"
 ],
 [
  103,
  "Early Hints",
  "https://www.rfc-editor.org/rfc/rfc8297.html"
 ],
 [
  104,
  "Upload Resumption Supported (temporary)",
  "https://www.iana.org/assignments/http-status-codes/"
 ],
 [
  200,
  "OK",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.3.1"
 ],
 [
  201,
  "Created",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.3.2"
 ],
 [
  202,
  "Accepted",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.3.3"
 ],
 [
  203,
  "Non-Authoritative Information",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.3.4"
 ],
 [
  204,
  "No Content",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.3.5"
 ],
 [
  205,
  "Reset Content",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.3.6"
 ],
 [
  206,
  "Partial Content",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.3.7"
 ],
 [
  207,
  "Multi-Status",
  "https://www.rfc-editor.org/rfc/rfc4918.html"
 ],
 [
  208,
  "Already Reported",
  "https://www.rfc-editor.org/rfc/rfc5842.html"
 ],
 [
  226,
  "IM Used",
  "https://www.rfc-editor.org/rfc/rfc3229.html"
 ],
 [
  300,
  "Multiple Choices",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.4.1"
 ],
 [
  301,
  "Moved Permanently",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.4.2"
 ],
 [
  302,
  "Found",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.4.3"
 ],
 [
  303,
  "See Other",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.4.4"
 ],
 [
  304,
  "Not Modified",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.4.5"
 ],
 [
  305,
  "Use Proxy",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.4.6"
 ],
 [
  306,
  "(Unused)",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.4.7"
 ],
 [
  307,
  "Temporary Redirect",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.4.8"
 ],
 [
  308,
  "Permanent Redirect",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.4.9"
 ],
 [
  400,
  "Bad Request",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.1"
 ],
 [
  401,
  "Unauthorized",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.2"
 ],
 [
  402,
  "Payment Required",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.3"
 ],
 [
  403,
  "Forbidden",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.4"
 ],
 [
  404,
  "Not Found",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.5"
 ],
 [
  405,
  "Method Not Allowed",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.6"
 ],
 [
  406,
  "Not Acceptable",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.7"
 ],
 [
  407,
  "Proxy Authentication Required",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.8"
 ],
 [
  408,
  "Request Timeout",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.9"
 ],
 [
  409,
  "Conflict",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.10"
 ],
 [
  410,
  "Gone",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.11"
 ],
 [
  411,
  "Length Required",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.12"
 ],
 [
  412,
  "Precondition Failed",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.13"
 ],
 [
  413,
  "Content Too Large",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.14"
 ],
 [
  414,
  "URI Too Long",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.15"
 ],
 [
  415,
  "Unsupported Media Type",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.16"
 ],
 [
  416,
  "Range Not Satisfiable",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.17"
 ],
 [
  417,
  "Expectation Failed",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.18"
 ],
 [
  418,
  "(Unused)",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.19"
 ],
 [
  421,
  "Misdirected Request",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.20"
 ],
 [
  422,
  "Unprocessable Content",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.21"
 ],
 [
  423,
  "Locked",
  "https://www.rfc-editor.org/rfc/rfc4918.html"
 ],
 [
  424,
  "Failed Dependency",
  "https://www.rfc-editor.org/rfc/rfc4918.html"
 ],
 [
  425,
  "Too Early",
  "https://www.rfc-editor.org/rfc/rfc8470.html"
 ],
 [
  426,
  "Upgrade Required",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.22"
 ],
 [
  428,
  "Precondition Required",
  "https://www.rfc-editor.org/rfc/rfc6585.html"
 ],
 [
  429,
  "Too Many Requests",
  "https://www.rfc-editor.org/rfc/rfc6585.html"
 ],
 [
  431,
  "Request Header Fields Too Large",
  "https://www.rfc-editor.org/rfc/rfc6585.html"
 ],
 [
  451,
  "Unavailable For Legal Reasons",
  "https://www.rfc-editor.org/rfc/rfc7725.html"
 ],
 [
  500,
  "Internal Server Error",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.6.1"
 ],
 [
  501,
  "Not Implemented",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.6.2"
 ],
 [
  502,
  "Bad Gateway",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.6.3"
 ],
 [
  503,
  "Service Unavailable",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.6.4"
 ],
 [
  504,
  "Gateway Timeout",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.6.5"
 ],
 [
  505,
  "HTTP Version Not Supported",
  "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.6.6"
 ],
 [
  506,
  "Variant Also Negotiates",
  "https://www.rfc-editor.org/rfc/rfc2295.html"
 ],
 [
  507,
  "Insufficient Storage",
  "https://www.rfc-editor.org/rfc/rfc4918.html"
 ],
 [
  508,
  "Loop Detected",
  "https://www.rfc-editor.org/rfc/rfc5842.html"
 ],
 [
  510,
  "Not Extended (OBSOLETED)",
  "https://www.rfc-editor.org/rfc/rfc2774.html"
 ],
 [
  511,
  "Network Authentication Required",
  "https://www.rfc-editor.org/rfc/rfc6585.html"
 ]
];
// Meaning, diagnostic check, measurement rule. Keys follow the IANA registry.
const notes = {
100:['The server invites the client to send the request body.','Check Expect: 100-continue and the final response.','Follow the final result.'],
101:['The connection switches to an agreed protocol.','Check Upgrade headers and whether the new connection works.','Measure the handshake separately from the session.'],
102:['A legacy WebDAV server reports work in progress.','Look for a final response and elapsed time.','An interim response does not complete a task.'],
103:['The server sends early resource hints while preparing a response.','Check Link headers and final response timing.','Measure final delivery and page performance.'],
104:['A temporary registration signals support for resuming an upload.','Check the current IANA entry and upload protocol version. The listed expiry is 13 November 2027.','Count completed uploads separately.'],
200:['The request succeeded at the HTTP layer.','Check the response body, business result and latency.','A wrong, empty or late reply can still fail the objective.'],
201:['The request created one or more resources.','Verify the new resource identifier and persisted state.','Count as good if the intended creation succeeded.'],
202:['The server accepted work for processing. Completion is still pending.','Follow the job ID to its final state and deadline.','Separate acceptance from eventual completion.'],
203:['An intermediary transformed a successful response.','Compare the representation at the origin and proxy.','Check that the transformed result still meets the user need.'],
204:['The operation succeeded with no response body.','Verify that the client expects an empty reply and the change took effect.','Good when no payload is required.'],
205:['The operation succeeded and asks the client to reset its view.','Check form state and the completed operation.','Evaluate the intended action before counting it.'],
206:['The server delivered the requested range of content.','Compare Range and Content-Range, including byte boundaries.','A successful chunk may still be part of a failed download.'],
207:['A WebDAV response contains outcomes for multiple resources.','Read the individual statuses in the response body.','Choose per-item or whole-batch accounting before counting failures.'],
208:['A WebDAV result avoids listing a previously reported resource again.','Inspect resource bindings and the enclosing multistatus response.','Avoid counting a repeated binding twice.'],
226:['The server applied an instance manipulation such as a delta.','Check A-IM, IM and the cached base representation.','Verify the client reconstructed usable content.'],
300:['Several possible representations are available.','Check the choices presented to the client.','Count the completed selection when the journey requires one.'],
301:['The resource has a permanent new address.','Check Location, cached redirects and the final method.','Measure arrival at the intended destination.'],
302:['The resource is temporarily at another address.','Inspect Location, login redirects and loops.','An unexpected redirect to login can break the journey.'],
303:['The client should retrieve a separate resource to see the result.','Follow Location and verify the result page without repeating the write.','Check the original action and result separately.'],
304:['A conditional retrieval can reuse its cached representation.','Verify the validator and the cached content available to the client.','Usually good when the cached result is usable.'],
305:['This proxy-selection status is deprecated.','Review legacy proxy settings and avoid following untrusted proxy instructions.','Investigate unexpected use.'],
306:['This code is unused in the current standard.','Check for vendor-specific logs or a parsing problem.','Keep unknown outcomes visible until classified.'],
307:['A temporary redirect preserves the request method and body.','Check the destination and whether replaying the body is safe.','Assess the final result and total latency.'],
308:['A permanent redirect preserves the method and body.','Check stored redirect rules and the target endpoint.','Measure successful completion across the full redirect chain.'],
400:['The server cannot process the request due to a perceived client error.','Compare request syntax, schema and recent client or gateway changes. Correct the request before retrying.','Separate malformed input from valid traffic broken by a rollout.'],
401:['The request lacks valid authentication credentials.','Inspect the authentication challenge, credential expiry and issuer configuration.','Expected denial may be outside scope. Count valid users blocked by an authentication fault.'],
402:['Payment Required is reserved for future use. Products may define their own meaning.','Check the API contract and billing state before repeating a transaction.','Distinguish expected business restrictions from service failures.'],
403:['The server understands the request but refuses it.','Check roles, policy changes and the resource scope. Repeating the same request rarely helps.','An intended denial and an incorrect denial have different outcomes.'],
404:['The server cannot find the resource or chooses not to disclose it.','Check path, routing, tenant scope and whether the resource should exist.','An expected lookup miss can be valid. A broken link to an existing item may be bad.'],
405:['This method is unsupported for the resource.','Check the Allow header, route and HTTP method before retrying.','Investigate regressions when a documented method stops working.'],
406:['The server cannot provide a representation acceptable to the client.','Inspect Accept headers and supported formats.','Include failures of advertised formats in scope.'],
407:['The proxy requires authentication.','Inspect Proxy-Authenticate and the configured proxy identity.','Check whether the proxy belongs to the measured service boundary.'],
408:['The server stopped waiting for the complete client request.','Check upload duration, network stalls and request read timeouts.','Separate slow uploads from service-induced delays. A gateway waiting for its upstream is a different case.'],
409:['The request conflicts with the current resource state.','Read the current version and resolve the conflict before resubmitting.','Expected concurrency conflicts may be valid. Measure eventual user success.'],
410:['The resource is no longer available and this is likely permanent.','Check retirement policy and update stale links.','Treat unintended removal of an active resource as a potential failure.'],
411:['The server requires a known content length.','Check body framing and proxy compatibility.','Review clients sending valid requests that fail after a proxy change.'],
412:['A condition supplied by the client evaluated to false.','Refresh the resource and its validator before deciding whether to update.','A correctly prevented stale write may be a good outcome.'],
413:['The request content exceeds what the server will process.','Compare payload size with documented limits at every hop.','A valid upload below the promised limit should be investigated.'],
414:['The target URI is longer than the server will accept.','Check query length and redirects that repeatedly append parameters.','Count valid links broken by service-generated URLs.'],
415:['The request uses an unsupported content format or encoding.','Verify Content-Type, Content-Encoding and the actual bytes.','Check failures for formats the API promises to accept.'],
416:['The requested ranges cannot be served.','Check object size, range boundaries and stale resume offsets.','Assess whether a valid download could complete.'],
417:['The server cannot meet a request expectation.','Review Expect headers and intermediary support.','Investigate whether supported uploads fail.'],
418:['This entry is unused in the HTTP standard. The teapot nickname comes from an April Fools’ specification.','Check the application contract or proxy rule that generated it.','Determine the actual user outcome before classification.'],
421:['The request reached a server unable to answer for that authority.','Review connection reuse, routing, authority and TLS configuration. A fresh connection may help.','Count valid requests misrouted by the service.'],
422:['The content type and syntax were understood, but the instructions could not be processed.','Read validation details and compare business rules with the submitted data.','Distinguish expected validation from rejection of valid input.'],
423:['The target resource is locked.','Check WebDAV lock ownership and expiry.','Measure whether legitimate operations complete within their deadline.'],
424:['Another required action failed, preventing this operation.','Find the first failed operation in the dependency chain.','Avoid counting multiple symptoms as independent user attempts.'],
425:['The server declines to process a request that might be replayed as early data.','Retry after the TLS handshake without early data. Check client support.','Measure eventual completion within the original deadline.'],
426:['The server requires a different protocol.','Inspect Upgrade and client protocol support.','Track failures of supported clients after protocol changes.'],
428:['The server requires a conditional request to prevent unsafe updates.','Fetch the current validator and supply the appropriate precondition.','A correctly enforced precondition may protect the user.'],
429:['The client has exceeded a request rate limit.','Check quota scope, traffic bursts and Retry-After. Back off when retrying is safe.','Separate documented quota enforcement from overload affecting in-quota requests.'],
431:['Request headers are too large.','Check cookie growth, repeated headers and proxy limits. Reduce size before retrying.','Service-generated cookies can block legitimate users.'],
451:['Access is denied because of a legal restriction.','Identify the origin server or intermediary enforcing the restriction. Look for a Link header with rel="blocked-by" if supplied.','Document the affected population and agreed exclusions.'],
500:['An unexpected server condition prevented completion.','Trace the request ID through application errors and recent deployments. Verify side effects before replay.','Usually bad for eligible requests.'],
501:['The server lacks functionality needed to fulfill the request.','Check supported methods and feature availability across the deployment.','Count missing functionality that the service promised.'],
502:['A gateway received an invalid response from an upstream server.','Compare proxy and upstream logs for resets, invalid headers or protocol mismatches.','Usually bad for an eligible attempt. A timeout is a different failure mode.'],
503:['The server is temporarily unable to handle the request.','Inspect capacity, queue depth, healthy endpoints and maintenance. Respect Retry-After if present.','Usually bad for eligible users. Apply only agreed maintenance exclusions.'],
504:['A gateway did not receive a timely upstream response.','Trace proxy deadlines, saturation and dependency latency.','Usually bad when the request is eligible.'],
505:['The server does not support the requested major HTTP version.','Check protocol negotiation and compatibility across intermediaries.','Check failures for supported protocol versions.'],
506:['A configuration error causes a content negotiation loop.','Inspect variant mappings and resource negotiation configuration.','Usually bad for a valid retrieval.'],
507:['The server lacks storage to complete the operation.','Check free space, quotas, inodes and write errors.','Count eligible writes that could not complete.'],
508:['The server detected an infinite loop while processing a request.','Check recursive WebDAV bindings and traversal paths.','Count the failed operation once.'],
510:['An obsolete extension mechanism indicated further extensions were needed.','Check legacy interoperability and the current server contract.','Classify the underlying outcome.'],
511:['An intermediary requires authentication for network access.','Check captive portal and network access state before repeating a request.','Separate network access from origin availability when defining scope.']
};

// Each entry describes the next action for a specific response.
const retryAdvice = {
100:'Send the pending body if appropriate, then wait for the final response.',
101:'Continue with the negotiated protocol. Do not repeat the upgrade as an ordinary request.',
102:'Wait for the final outcome within the operation deadline. Avoid duplicate submissions.',
103:'Continue waiting for the final response. Early hints do not justify another request.',
104:'Follow the negotiated resumable-upload protocol and check the accepted offset before resuming.',
200:'Check the result before repeating anything. An application error may require a separate recovery action.',
201:'Use the created resource identifier. Repeating the creation could duplicate it.',
202:'Follow the job status or completion notification. Reposting may start duplicate work.',
203:'Check whether the transformed response is usable before requesting an alternative.',
204:'An empty body is expected. Do not repeat a completed write to obtain a payload.',
205:'Reset the client view as requested. Repeating the action may duplicate it.',
206:'Request only missing ranges with a consistent validator. Restart safely if the representation changed.',
207:'Inspect each item. Repeat only failed operations that can safely be replayed.',
208:'Use the earlier result for this binding. Do not submit it twice.',
226:'Apply the delta to the correct base or retrieve a full representation if reconstruction fails.',
300:'Select a suitable representation before sending another request.',
301:'Check Location and method behavior. Some clients change POST to GET. Never replay a write blindly.',
302:'Check the temporary destination and method behavior. Some clients change POST to GET.',
303:'Retrieve the indicated resource, normally with GET or HEAD. Avoid resubmitting the original write.',
304:'Reuse the matching cached representation after updating its metadata. If no usable copy exists, make an unconditional retrieval.',
305:'Do not automatically switch proxies. This response is deprecated.',
306:'Unused code. Investigate the emitter before automating recovery.',
307:'Follow the temporary Location only if safe. Preserve the method and body and limit redirects.',
308:'Follow the permanent Location only if safe. Preserve the method and body and limit redirects.',
400:'Fix the request or confirmed service regression before resubmitting.',
401:'Inspect the authentication challenge. Renew credentials if appropriate, then limit reattempts.',
402:'Check the provider contract and transaction state first. Avoid duplicate charges.',
403:'Avoid retries with the same credentials. Verify the intended access policy.',
404:'Check the resource and route. Retry only if a temporary absence is expected, such as propagation delay.',
405:'Check Allow and use the documented method for the intended operation.',
406:'Choose a supported representation and adjust negotiation headers.',
407:'Resolve the proxy authentication challenge before another attempt.',
408:'A new connection may help. Before repeating a write, verify that replay is safe.',
409:'Reconcile the conflict with current state before resubmitting.',
410:'Update the stale reference. Repeated requests to a retired resource rarely help.',
411:'Provide an accurate Content-Length when required and supported.',
412:'Fetch the current validator and reconcile changes before a new conditional write.',
413:'Reduce the payload. For a temporary limit, check Retry-After if supplied and ensure replay is safe.',
414:'Shorten the URI or correct the redirect loop before retrying.',
415:'Correct the format or encoding before sending the request again.',
416:'Refresh the object size and request a valid range.',
417:'If the request included Expect: 100-continue, the client should repeat it without that expectation. Check other expectations separately.',
418:'Unused status. Check the implementation before taking automatic action.',
421:'A client may retry over a different connection, even for a non-idempotent method. Use a connection appropriate to the target origin.',
422:'Correct the invalid instructions or business input before resubmitting.',
423:'Wait for a legitimate lock release or supply the correct lock token.',
424:'Resolve the failed prerequisite and inspect any completed steps before resubmitting.',
425:'After early data is rejected, retry after the TLS handshake without using early data.',
426:'Negotiate the required supported protocol before resending.',
428:'Fetch a current validator and include the required precondition.',
429:'Check quota and wait for Retry-After when supplied. Otherwise back off with jitter. Retry only safe operations within a shared retry budget and caller deadline.',
431:'Reduce header size and fix repeated or oversized fields before retrying.',
451:'Do not automatically retry a policy restriction. Check the response explanation.',
500:'Investigate the failure. Retry only transient errors with safe replay, bounded attempts and backoff.',
501:'Check feature support. Repeating the unchanged request on the same implementation rarely helps.',
502:'Check whether the upstream applied the operation. Limit safe retries with a deadline, backoff and jitter.',
503:'Respect Retry-After if provided. Use bounded backoff with jitter for safe operations. Stop when the retry budget or deadline is exhausted.',
504:'Check the operation outcome first. A timeout leaves completion uncertain. Limit safe retries within the deadline.',
505:'Confirm a compatible HTTP version before trying again.',
506:'Fix the negotiation configuration before trying again.',
507:'For a WebDAV request triggered by a user action, the client must not repeat it until a separate user action requests it. Check storage availability first.',
508:'Correct the dependency or traversal loop before trying again.',
510:'Obsolete mechanism. Check the current protocol contract before retrying.',
511:'Resolve network access first. Confirm the intended origin before sending another request.'
};
