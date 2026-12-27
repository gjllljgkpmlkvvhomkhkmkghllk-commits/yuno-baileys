# Laporan update WhatsApp Web

- Revisi terpasang: `1060053196`
- Revisi live: `1060858431`
- Revisi yang dianalisis: `1060858431`
- Snapshot dipakai: `/home/runner/work/yuno-baileys/yuno-baileys/.wa-bundle/1060858431`
- Snapshot pembanding: `/home/runner/work/yuno-baileys/yuno-baileys/.wa-bundle/1060053196`

## Kesimpulan: `needs-work`

Ada field protobuf yang belum ada di WAProto. Jalankan sync:proto lalu verifikasi ulang.

## Pemeriksaan protobuf

- Field `Message`: bundle 123, WAProto 124
- Field `Message` yang hilang: 1
  - `forwardedInteractiveA2UiMessage` (field 144)
- Tipe dengan field kurang: 6
  - `BotAgentDeepLinkMetadata`: pairingSuite, pqPairingCiphertext
  - `ContextInfo.BusinessMessageForwardInfo`: originalMessageId
  - `HistorySync`: chatModeFutureProofStates
  - `Message.Call`: serviceCallContext
  - `Message.EventInviteMessage`: coverImageOrigin
  - `Message.ProtocolMessage`: wasaPairingConfirm
- Tipe yang tidak dideklarasikan WAProto sama sekali: 17
- Round-trip encoder: GAGAL

```
Round-tripped 3213 fields across the bundle.
Checked 33 FutureProofMessage wrappers against normalizeMessageContent.
1 fields failed:
  - FUTURE_PROOF_MESSAGE_KEYS is missing forwardedInteractiveA2UiMessage, so normalizeMessageContent leaves them wrapped
```


- Sebelum: revisi `1060053196` (/home/runner/work/yuno-baileys/yuno-baileys/.wa-bundle/1060053196)
- Sesudah: revisi `1060858431` (/home/runner/work/yuno-baileys/yuno-baileys/.wa-bundle/1060858431)
- Menyentuh protokol: **YA**

## Protobuf

Field `Message` baru (1):
  - `forwardedInteractiveA2UiMessage`

Tipe baru (6):
  - `ChatModeFutureProofRecord: fpVersion (1), fpType (2), fpBlob (3)`
  - `ChatModeFutureProofState: chatId (1), records (2)`
  - `Message.Call.ServiceCallContext: version (1), businessLid (2), callerDeviceJid (3), nativeCallId (4)`
  - `WasaPairingConfirm: pairingSuite (1), pairingRoutingToken (2), offerDigest (3), confirmTag (4)`
  - `WasaPairingOffer: version (1), pairingRoutingToken (2), suites (3)`
  - `WasaPairingSuiteOffer: suite (1), classicalPublicKey (2), pqPublicKey (3), pqKeyHash (4)`

Tipe dengan field tambahan (7):
  - `BotAgentDeepLinkMetadata: pqPairingCiphertext (5), pairingSuite (6)`
  - `ContextInfo.BusinessMessageForwardInfo: originalMessageId (2)`
  - `HistorySync: chatModeFutureProofStates (33)`
  - `Message: forwardedInteractiveA2UiMessage (144)`
  - `Message.Call: serviceCallContext (14)`
  - `Message.EventInviteMessage: coverImageOrigin (14)`
  - `Message.ProtocolMessage: wasaPairingConfirm (45)`

## Modul

Total sekarang: 7889

Ditambah (199):
  - `BladeRunnerDeferredClient`
  - `BladeRunnerInstrumentedStreamHandler`
  - `BladeRunnerStreamHandler`
  - `BladeRunnerStreamStatus`
  - `DGWConstants`
  - `DGWEnvUtil`
  - `DGWRequestStreamDeferredClient`
  - `FlipperCometDevToolsImpl`
  - `FlipperPluginsManager`
  - `MQTTRequestStreamUtils`
  - `MediaWorkerPool`
  - `QPLFlipperPlugin`
  - `QPLSapienzPlugin`
  - `QPLUserTimingPlugin`
  - `QuickLogEvents`
  - `RequestStreamHandler`
  - `RtiRequestStreamE2eClientBatchFalcoEvent`
  - `RtiRequestStreamE2eClientFalcoEvent`
  - `RtiRequestStreamQosFalcoEvent`
  - `TransportSelectingClient`
  - `TransportSelectingClientCCResolver`
  - `TransportSelectingClientSingleton`
  - `TransportSelectingClientUtils`
  - `WABlobToImage`
  - `WACalculateBoundOutputSize`
  - `WACryptoSha256HexSync`
  - `WADecodeImage`
  - `WAEncodeProgressiveJpeg`
  - `WAGenerateImageThumbnailWithoutDOM`
  - `WALoadMozjpegWasmV2`
  - `WAMediaStorageIoTesting`
  - `WAMediaUtilsWasmUrl`
  - `WAMediaWasmWorker`
  - `WAMediaWasmWorkerClient`
  - `WAMozjpegWasmV2`
  - `WAMp4RepairMux`
  - `WAOffscreenCanvasUtils`
  - `WAOpfsSyncStorage`
  - `WAWebAeaAdvCacheGrowth`
  - `WAWebAeaIdentityBusinessRead`
  - _…dan 159 lainnya_

Dihapus (1611):
  - `BaseMenu.react`
  - `BaseMenuFocusGroup`
  - `BaseMenuItemRoleContext`
  - `BasePopover.react`
  - `BasePopoverDownEdgeArrow.svg.react`
  - `BasePopoverDownInsetArrow.svg.react`
  - `BasePopoverRightEdgeArrow.svg.react`
  - `BasePopoverRightInsetArrow.svg.react`
  - `BasePopoverSVGArrowContainer.react`
  - `BaseRadio.react`
  - `BaseSwitch.react`
  - `BillingContextFactoryQuery$Parameters`
  - `BillingContextFactoryQuery_facebookRelayOperation`
  - `BillingLazyWizard.entrypoint`
  - `BillingWhatsAppWebWizardRoot.entrypoint`
  - `BoostedComponentFalcoEvent`
  - `ClientIDs`
  - `ClientSRInfoLogger`
  - `ClientSrInfoFalcoEvent`
  - `CometRelay`
  - `CometRelayQueryProfiler`
  - `FDSHeadlineWithAddOn.react`
  - `FDSTextPairing.react`
  - `FocusGroup.react`
  - `JSSchedulerLoomProvider`
  - `LexicalA11y`
  - `LexicalA11y.prod`
  - `LexicalCode`
  - `LexicalCode.prod`
  - `LexicalCodeCore`
  - `LexicalCodeCore.prod`
  - `LexicalExtensionRootElementExtension`
  - `LexicalExtensionRootElementExtension.prod`
  - `LexicalLink`
  - `LexicalLink.prod`
  - `LexicalList`
  - `LexicalList.prod`
  - `LexicalRichText`
  - `LexicalRichText.prod`
  - `MLCComposer.react`
  - _…dan 1571 lainnya_

## Tag stanza (smax)

Total sekarang: 148

Ditambah (0):
  _(tidak ada)_

Dihapus (18):
  - `coex_token`
  - `id`
  - `identity`
  - `my_question_responses`
  - `non_e2ee_attestation`
  - `op`
  - `org`
  - `orgs_list`
  - `padding`
  - `pq_last_resort_key`
  - `pq_list`
  - `revoke`
  - `signature`
  - `skey`
  - `spam_list`
  - `type`
  - `value`
  - `verified_name`

## Atribut stanza

Total sekarang: 192

Ditambah (0):
  _(tidak ada)_

Dihapus (14):
  - `item@action`
  - `item@category`
  - `item@duration`
  - `item@entry_point`
  - `item@reason`
  - `item@signup_id`
  - `my_question_responses@server_id`
  - `non_e2ee_attestation@account_type`
  - `op@mode`
  - `op@reason`
  - `org@action`
  - `org@org_id`
  - `orgs_list@dhash`
  - `spam_list@event_id`

## Namespace (xmlns)

Total sekarang: 24

Ditambah (0):
  _(tidak ada)_

Dihapus (2):
  - `optoutlist`
  - `urn:xmpp:whatsapp:dirty`

## Operasi MEX WhatsApp (w:mex)

Total sekarang: 44

Ditambah (3):
  - `WAWebMexContactDiscoveryJobQuery 29259231387032955`
  - `WAWebMexGroupCreateJobMutation 29046093075066249`
  - `WAWebMexSharableEventGuestJoinedWaNotificationsQuery 29513946181560749`

Dihapus (21):
  - `WAWebMexCachedTokenJobMutation 27013462064904056`
  - `WAWebMexFetchLinkedGroupInfoJobQuery 29608014298802449`
  - `WAWebMexFetchNewsletterDirectoryCategoriesPreviewJobQuery 35266481849605779`
  - `WAWebMexFetchNewsletterDirectoryListJobQuery 26125047313831973`
  - `WAWebMexFetchNewsletterDirectorySearchResultsJobQuery 26301059626252132`
  - `WAWebMexFetchNewsletterFollowersJobQuery 27472091235714801`
  - `WAWebMexFetchRecommendedNewslettersJobQuery 25806748772361516`
  - `WAWebMexFetchSimilarNewslettersJobQuery 26217043484590756`
  - `WAWebMexGroupCreateJobMutation 29652146351081768`
  - `WAWebMexGroupEmailInvitesJobCreateMutation 28924495523913129`
  - `WAWebMexGroupEmailInvitesJobQuery 27742383052126908`
  - `WAWebMexGroupEmailInvitesJobRemindMutation 40721519510794913`
  - `WAWebMexGroupJoinJobMutation 29541579818810800`
  - `WAWebMexNewsletterStarCountJobDecrementMutation 29205792952420958`
  - `WAWebMexNewsletterStarCountJobIncrementMutation 29297669133230872`
  - `WAWebMexOrgMemberUpdateNotificationHandlerPnLidChangeQuery 29149456668082979`
  - `WAWebMexOrgMemberUpdateNotificationHandlerQuery 29436659042625391`
  - `WAWebMexOrgUpdateNotificationHandlerQuery 28963912629954605`
  - `WAWebMexPhoneNumberSharingChangeNotificationQuery 28765657166450329`
  - `WAWebMexPhoneNumberSharingChangeNotificationSideSubQuery 40190676650575985`
  - `WAWebMexSharableEventGuestJoinedWaNotificationsQuery 28828665613459115`

## Operasi Relay (semua, termasuk UI Facebook)

Total sekarang: 63

Ditambah (4):
  - `WAWebCanonicalUserValidQuery 25995999653397511`
  - `WAWebMexContactDiscoveryJobQuery 29259231387032955`
  - `WAWebMexGroupCreateJobMutation 29046093075066249`
  - `WAWebMexSharableEventGuestJoinedWaNotificationsQuery 29513946181560749`

Dihapus (35):
  - `WAWebAddLabyrinthPeerDeviceJobMutation 40735253742786259`
  - `WAWebFetchLabyrinthEpochChainJobQuery 29257552907187049`
  - `WAWebGetNumbersForBrandIdsJobQuery 28724500483870087`
  - `WAWebMexCachedTokenJobMutation 27013462064904056`
  - `WAWebMexFetchLinkedGroupInfoJobQuery 29608014298802449`
  - `WAWebMexFetchNewsletterDirectoryCategoriesPreviewJobQuery 35266481849605779`
  - `WAWebMexFetchNewsletterDirectoryListJobQuery 26125047313831973`
  - `WAWebMexFetchNewsletterDirectorySearchResultsJobQuery 26301059626252132`
  - `WAWebMexFetchNewsletterFollowersJobQuery 27472091235714801`
  - `WAWebMexFetchRecommendedNewslettersJobQuery 25806748772361516`
  - `WAWebMexFetchSimilarNewslettersJobQuery 26217043484590756`
  - `WAWebMexGroupCreateJobMutation 29652146351081768`
  - `WAWebMexGroupEmailInvitesJobCreateMutation 28924495523913129`
  - `WAWebMexGroupEmailInvitesJobQuery 27742383052126908`
  - `WAWebMexGroupEmailInvitesJobRemindMutation 40721519510794913`
  - `WAWebMexGroupJoinJobMutation 29541579818810800`
  - `WAWebMexNewsletterStarCountJobDecrementMutation 29205792952420958`
  - `WAWebMexNewsletterStarCountJobIncrementMutation 29297669133230872`
  - `WAWebMexOrgMemberUpdateNotificationHandlerPnLidChangeQuery 29149456668082979`
  - `WAWebMexOrgMemberUpdateNotificationHandlerQuery 29436659042625391`
  - `WAWebMexOrgUpdateNotificationHandlerQuery 28963912629954605`
  - `WAWebMexPhoneNumberSharingChangeNotificationQuery 28765657166450329`
  - `WAWebMexPhoneNumberSharingChangeNotificationSideSubQuery 40190676650575985`
  - `WAWebMexSharableEventGuestJoinedWaNotificationsQuery 28828665613459115`
  - `WAWebNativeMLModelQuery 32743078615336512`
  - `WAWebRegisterMetaAiThreadGQLMutation 28720664240963677`
  - `WAWebSharableEventCreateJobMutation 29484204027929542`
  - `WAWebSharableEventJoinViaLinkJobMutation 29516190414667747`
  - `WAWebSharableEventLeaveJobMutation 40086372971011214`
  - `WAWebSharableEventLinkPreviewJobQuery 40333290082982887`
  - `WAWebSharableEventListJobQuery 30010296588553636`
  - `WAWebSharableEventPlaceSearchJobQuery 29474105825541283`
  - `WAWebSharableEventPresetCoversJobQuery 28576224488725983`
  - `WAWebSharableEventUpdateJobMutation 40284114741201878`
  - `WAWebSharableEventUpdateRsvpJobMutation 29227982660226602`

## Path media

Total sekarang: 35

Ditambah (0):
  _(tidak ada)_

Dihapus (0):
  _(tidak ada)_

## Flag / feature string

Total sekarang: 6272

Ditambah (95):
  - `accept_pdfn_start`
  - `accept_pdfn_start_end`
  - `access_token_invalid`
  - `actions_stream`
  - `ai_group_agent_sender_timezone_enabled`
  - `ai_group_muse_companion_enabled`
  - `ai_group_muse_enabled`
  - `ai_group_muse_member_connectors_enabled`
  - `ai_hatch_connections_conversation_history_files_enabled`
  - `ai_initiated`
  - `ai_rich_response_forward_media_sending_enabled`
  - `authentication_failed`
  - `br_consumer_pix_sync_receive_web_enabled`
  - `business_chats_folder_kill_switch_enabled`
  - `canonical_auth_v2_lifecycle`
  - `challenge_expired`
  - `challenge_issuance_failed`
  - `channels_admin_message_insights_enabled`
  - `channels_qpl_improvements_supported_types`
  - `chat_record`
  - `credentials_store_failed`
  - `ctwa_3pd_data_sharing_additional_logging`
  - `ctwa_3pd_data_sharing_title_change`
  - `custom_payment_methods_sync`
  - `default_group`
  - `dgw_auth_token`
  - `display_username`
  - `encode_progressive_jpeg`
  - `endpoint_disabled`
  - `enforcement_off`
  - `events_v2_plus_n_guests_enabled`
  - `follow_unfollow_request_end`
  - `follow_unfollow_request_start`
  - `frontend_dispatch_failed`
  - `group_history_notice_view_details_enabled`
  - `hd_download_auto_quality`
  - `in_memory`
  - `malformed_mutation`
  - `mc_ep_version`
  - `meta_ai_thread_welcome`
  - _…dan 55 lainnya_

Dihapus (866):
  - `account_performance_section`
  - `account_performance_window_button`
  - `account_sync_timeout`
  - `acp2_author`
  - `active_epoch_id`
  - `actor_id`
  - `add_attachment_button`
  - `add_audience_button`
  - `add_cta_button`
  - `add_funds_wizard`
  - `admin_request_required`
  - `advanced_tools_toggle`
  - `after_accept`
  - `after_party_dialog`
  - `after_reading`
  - `agent_in_announcement_group`
  - `agent_name_repeat`
  - `agent_permission`
  - `ai_content_inspection_url_enabled`
  - `ai_learning_clear_chat_disable_empty_chats`
  - `ai_meta_ai_thread_profile_pic_badge_enabled`
  - `aim_model_batched_manifest`
  - `allow_additional_guests`
  - `allow_for_origin`
  - `already_received`
  - `android_tablet_arm_assigned`
  - `android_tablet_detection_failed`
  - `android_tablet_overlay_control`
  - `asset_count`
  - `asset_handle`
  - `asset_type`
  - `async_drain`
  - `attachment_catalog_full_catalog_selected`
  - `attachment_catalog_preview_button`
  - `attachment_catalog_product_selected`
  - `attachment_catalog_remove_button`
  - `attachment_document_preview_button`
  - `attachment_document_remove_button`
  - `attachment_image_preview_button`
  - `attachment_image_remove_button`
  - _…dan 826 lainnya_

