# Laporan update WhatsApp Web

- Revisi terpasang: `1058830643`
- Revisi live: `1060053196`
- Revisi yang dianalisis: `1060053196`
- Snapshot dipakai: `/home/runner/work/yuno-baileys/yuno-baileys/.wa-bundle/1060053196`
- Snapshot pembanding: `/home/runner/work/yuno-baileys/yuno-baileys/.wa-bundle/1058830643`

## Kesimpulan: `needs-work`

Ada field protobuf yang belum ada di WAProto. Jalankan sync:proto lalu verifikasi ulang.

## Pemeriksaan protobuf

- Field `Message`: bundle 122, WAProto 123
- Field `Message` yang hilang: 1
  - `upiQrImageMessage` (field 143)
- Tipe dengan field kurang: 7
  - `BotMetadata`: promptTemplateMetadata, streamPhase
  - `CertChain.NoiseCertificate`: altSignature
  - `CertChain.NoiseCertificate.Details`: altKey, certificateProfile
  - `DeviceCapabilities.NewsletterChatsMigration`: channelsFolder
  - `HandshakeMessage.ClientHello`: serverAuthProfile
  - `Message.ChatModeFutureProof`: internalPilot
  - `SyncActionValue`: channelsFolderChatPreferenceAction, labelScheduleAction
- Tipe yang tidak dideklarasikan WAProto sama sekali: 74
- Round-trip encoder: lulus


- Sebelum: revisi `1058830643` (/home/runner/work/yuno-baileys/yuno-baileys/.wa-bundle/1058830643)
- Sesudah: revisi `1060053196` (/home/runner/work/yuno-baileys/yuno-baileys/.wa-bundle/1060053196)
- Menyentuh protokol: **YA**

## Protobuf

Field `Message` baru (1):
  - `upiQrImageMessage`

Tipe baru (5):
  - `BotPromptTemplateMetadata: promptKey (1)`
  - `Message.UpiQrImageMessage: imageMessage (1), isPaymentRequest (2)`
  - `SyncActionValue.ChannelsFolderChatPreferenceAction: preference (1)`
  - `SyncActionValue.LabelScheduleAction: notificationScheduleEnabled (1), windows (2), muteOutside (3), hideOutside (4), unmutedUntilMs (5), unhiddenUntilMs (6)`
  - `SyncActionValue.LabelScheduleAction.ScheduleWindow: days (1), startMinutes (2), endMinutes (3)`

Tipe dengan field tambahan (8):
  - `BotMetadata: promptTemplateMetadata (47), streamPhase (48)`
  - `CertChain.NoiseCertificate: altSignature (3)`
  - `CertChain.NoiseCertificate.Details: altKey (6), certificateProfile (8)`
  - `DeviceCapabilities.NewsletterChatsMigration: channelsFolder (4)`
  - `HandshakeMessage.ClientHello: serverAuthProfile (12)`
  - `Message: upiQrImageMessage (143)`
  - `Message.ChatModeFutureProof: internalPilot (20)`
  - `SyncActionValue: channelsFolderChatPreferenceAction (104), labelScheduleAction (105)`

## Modul

Total sekarang: 9301

Ditambah (834):
  - `BillingContextFactoryQuery$Parameters`
  - `BillingContextFactoryQuery_facebookRelayOperation`
  - `BillingLazyWizard.entrypoint`
  - `BillingWhatsAppWebWizardRoot.entrypoint`
  - `BoostedComponentFalcoEvent`
  - `ClientSRInfoLogger`
  - `ClientSrInfoFalcoEvent`
  - `FalcoRelayTransport`
  - `GroupRootKeyDecryptionFalcoEvent`
  - `GroupRootKeyEncryptionFalcoEvent`
  - `GroupRootKeyLifecycleFalcoEvent`
  - `GroupRootKeyRecoveryFalcoEvent`
  - `JSResourceReference`
  - `JSSchedulerLoomProvider`
  - `NestedRelayEntryPointBuilderUtils`
  - `ReactiveExecutorExecTimeResolverTransformer`
  - `ReactiveExecutorResolverFragments`
  - `RelayHooks`
  - `VideoPlayerNextgendashEngineData`
  - `VideoPlayerNextgendashImplementation.react`
  - `VirtualizationContext`
  - `WAIsWebP`
  - `WAKaleidoscopeComponent`
  - `WASmaxBlocklistsUpdateOptOutListRPC`
  - `WASmaxGroupsRevokeRequestCodeRPC`
  - `WASmaxInBlocklistsBizOptOutBrandIDMixin`
  - `WASmaxInBlocklistsBizOptOutIds`
  - `WASmaxInBlocklistsBizOptOutJidMixin`
  - `WASmaxInBlocklistsBizOptOutResponseMixin`
  - `WASmaxInNewslettersGetNewsletterResponsesClientErrors`
  - `WASmaxInNewslettersNewsletterQuestionResponseMixin`
  - `WASmaxInNewslettersQuestionResponseMessageMixin`
  - `WASmaxInNewslettersQuestionResponseReactionsMixin`
  - `WASmaxInNewslettersQuestionTypeResponseMixin`
  - `WASmaxInNewslettersResponseServerIDMixin`
  - `WASmaxNewslettersGetMyNewsletterResponsesRPC`
  - `WASmaxSpamEventReportRPC`
  - `WAWasmJcoRuntime`
  - `WAWebAeaIdentityLookupWrites`
  - `WAWebAeaRetryOds`
  - _…dan 794 lainnya_

Dihapus (2291):
  - `ACSCachedTokenModule`
  - `ACSCipherSuiteModule`
  - `ACSClient`
  - `ACSClientBuilderWasmV3`
  - `ACSCommon`
  - `ACSTokenHmacUtil`
  - `ACSTokenUtil`
  - `AeadAes128Gcm`
  - `AeadChaPoly`
  - `AutoplayRulesEngine`
  - `BasePopoverReflowSheetContext`
  - `BaseRow.react`
  - `BaseRowContext`
  - `BaseRowItem.react`
  - `BaseSVGIcon.react`
  - `BaseScrollableArea.react`
  - `CDSTooltipStyles`
  - `CSSUserAgentSupports`
  - `CVCv3DisabledPlayerOrigins`
  - `CVCv3DisabledPlayerSubOrigins`
  - `CVCv3SubscriptionHelper`
  - `CallPrivacySettingUserJourneyFalcoEvent`
  - `CallScreeningUserJourneyFalcoEvent`
  - `CappedListItemContext`
  - `CometAudioManagerContexts`
  - `CometAudioManagerHooks`
  - `CometAudioManagerNoop.react`
  - `CometColumnContext`
  - `CometColumnItem.react`
  - `CometComponentWithKeyCommands.react`
  - `CometDebounce`
  - `CometDensityModeContext`
  - `CometErrorBoundary.react`
  - `CometErrorCodeExtraHandlers`
  - `CometErrorOverlay`
  - `CometExceptionDialog.react`
  - `CometFacebookHelpURLConstants`
  - `CometFullScreen`
  - `CometImage.react`
  - `CometImageFromIXValue.react`
  - _…dan 2251 lainnya_

## Tag stanza (smax)

Total sekarang: 166

Ditambah (2):
  - `my_question_responses`
  - `revoke`

Dihapus (40):
  - `automated`
  - `biz_api_report`
  - `biz_opt_out`
  - `blinded_credential`
  - `blocking`
  - `call`
  - `call_info`
  - `config_id`
  - `content_validation`
  - `context`
  - `data`
  - `disclosure`
  - `entry_point`
  - `extension_screen`
  - `franking`
  - `franking_tag`
  - `frx`
  - `hsm`
  - `iab`
  - `id_sign`
  - `media`
  - `media_list`
  - `multicast`
  - `pay`
  - `project_name`
  - `props`
  - `raw`
  - `reporting_additional_info`
  - `reporting_content`
  - `reporting_token_key`
  - `reporting_validation`
  - `sign_credential`
  - `source`
  - `tag`
  - `tagset`
  - `uistate`
  - `uistateset`
  - `url_number`
  - `url_text`
  - `user_initiated_extension`

## Atribut stanza

Total sekarang: 206

Ditambah (7):
  - `item@category`
  - `item@duration`
  - `item@entry_point`
  - `item@reason`
  - `item@signup_id`
  - `my_question_responses@server_id`
  - `spam_list@event_id`

Dihapus (80):
  - `biz_api_report@known_account`
  - `biz_api_report@message_report`
  - `biz_opt_out@business_discovery_entry_point`
  - `biz_opt_out@business_discovery_id`
  - `biz_opt_out@business_discovery_timestamp`
  - `biz_opt_out@entry_point`
  - `biz_opt_out@first_message`
  - `biz_opt_out@reason`
  - `biz_opt_out@reason_description`
  - `blocking@action`
  - `call@from`
  - `call@id`
  - `call@to`
  - `call_info@adder`
  - `call_info@creator`
  - `call_info@duration`
  - `call_info@mediatype`
  - `call_info@reason`
  - `call_info@start_time`
  - `call_info@terminate_reason`
  - `call_info@terminator`
  - `content_validation@type`
  - `disclosure@id`
  - `disclosure@lc`
  - `disclosure@lg`
  - `disclosure@version`
  - `entry_point@source`
  - `extension_screen@entry_point`
  - `extension_screen@extension_id`
  - `extension_screen@name`
  - `extension_screen@session_id`
  - `extension_screen@t`
  - `hsm@tid`
  - `iab@reported_link`
  - `media@id`
  - `media@type`
  - `media_list@id`
  - `media_list@type`
  - `message@deleted_reason`
  - `message@from`
  - _…dan 40 lainnya_

## Namespace (xmlns)

Total sekarang: 26

Ditambah (1):
  - `optoutlist`

Dihapus (2):
  - `abt`
  - `spam`

## Operasi MEX WhatsApp (w:mex)

Total sekarang: 62

Ditambah (25):
  - `WAWebMexFetchBusinessHoldoutsQuery 29758182570485215`
  - `WAWebMexFetchGroupInfoIncludBotsJobAcp2Query 29797839469820279`
  - `WAWebMexFetchGroupInfoIncludBotsJobQuery 28851008657931674`
  - `WAWebMexFetchGroupInfoJobAcp2Query 39992921546989318`
  - `WAWebMexFetchGroupInfoJobQuery 29069915892672166`
  - `WAWebMexFetchLinkedGroupInfoJobQuery 29608014298802449`
  - `WAWebMexFetchMembershipApprovalRequestsJobQuery 29467610452833458`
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
  - `WAWebMexGroupEncryptionKeysNotificationsQuery 29291065607169627`
  - `WAWebMexGroupJoinJobMutation 29541579818810800`
  - `WAWebMexGroupMembershipRequestRetryJobMutation 30207350148852463`
  - `WAWebMexNewsletterStarCountJobDecrementMutation 29205792952420958`
  - `WAWebMexNewsletterStarCountJobIncrementMutation 29297669133230872`
  - `WAWebMexOrgMemberUpdateNotificationHandlerPnLidChangeQuery 29149456668082979`
  - `WAWebMexOrgMemberUpdateNotificationHandlerQuery 29436659042625391`
  - `WAWebMexOrgUpdateNotificationHandlerQuery 28963912629954605`

Dihapus (13):
  - `WAWebMexCreateInviteCodeJobMutation 28250338504572715`
  - `WAWebMexCreateReportAppealJobMutation 27103316329328467`
  - `WAWebMexFetchGroupInfoIncludBotsJobAcp2Query 40388198997445170`
  - `WAWebMexFetchGroupInfoIncludBotsJobQuery 29271059362564039`
  - `WAWebMexFetchGroupInfoJobAcp2Query 29587405674282945`
  - `WAWebMexFetchGroupInfoJobQuery 28997152336593340`
  - `WAWebMexFetchMembershipApprovalRequestsJobQuery 41213668101565839`
  - `WAWebMexFetchReachoutTimelockJobQuery 23983697327930364`
  - `WAWebMexFetchTextStatusListJobQuery 24072923595647473`
  - `WAWebMexGroupStoreAndSendInviteSmsJobMutation 29313771494886407`
  - `WAWebMexGroupStoreInviteSmsJobMutation 26810859745268181`
  - `WAWebMexLogServerSentInviteIntentJobMutation 28486062674347663`
  - `WAWebMexPaymentsPasskeyHasCredentialJobQuery 36878915648418618`

## Operasi Relay (semua, termasuk UI Facebook)

Total sekarang: 94

Ditambah (36):
  - `WAWebGetNumbersForBrandIdsJobQuery 28724500483870087`
  - `WAWebMexFetchBusinessHoldoutsQuery 29758182570485215`
  - `WAWebMexFetchGroupInfoIncludBotsJobAcp2Query 29797839469820279`
  - `WAWebMexFetchGroupInfoIncludBotsJobQuery 28851008657931674`
  - `WAWebMexFetchGroupInfoJobAcp2Query 39992921546989318`
  - `WAWebMexFetchGroupInfoJobQuery 29069915892672166`
  - `WAWebMexFetchLinkedGroupInfoJobQuery 29608014298802449`
  - `WAWebMexFetchMembershipApprovalRequestsJobQuery 29467610452833458`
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
  - `WAWebMexGroupEncryptionKeysNotificationsQuery 29291065607169627`
  - `WAWebMexGroupJoinJobMutation 29541579818810800`
  - `WAWebMexGroupMembershipRequestRetryJobMutation 30207350148852463`
  - `WAWebMexNewsletterStarCountJobDecrementMutation 29205792952420958`
  - `WAWebMexNewsletterStarCountJobIncrementMutation 29297669133230872`
  - `WAWebMexOrgMemberUpdateNotificationHandlerPnLidChangeQuery 29149456668082979`
  - `WAWebMexOrgMemberUpdateNotificationHandlerQuery 29436659042625391`
  - `WAWebMexOrgUpdateNotificationHandlerQuery 28963912629954605`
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

Dihapus (23):
  - `WAWebACSServerProviderConfigQuery 25133761326299603`
  - `WAWebACSServerProviderIssuanceMutation 26039599689054760`
  - `WAWebBrResolvePaymentAccountLinkQuery 28887515270916004`
  - `WAWebExternalCtxAuthoriseWAChatMutation 9790465291023292`
  - `WAWebFetchOHAIKeyConfigJobQuery 29366514836329275`
  - `WAWebGroupSuspensionAppealMutation 25946115325088226`
  - `WAWebHatchGenAbraTokenJobMutation 38759243317054335`
  - `WAWebMexCreateInviteCodeJobMutation 28250338504572715`
  - `WAWebMexCreateReportAppealJobMutation 27103316329328467`
  - `WAWebMexFetchGroupInfoIncludBotsJobAcp2Query 40388198997445170`
  - `WAWebMexFetchGroupInfoIncludBotsJobQuery 29271059362564039`
  - `WAWebMexFetchGroupInfoJobAcp2Query 29587405674282945`
  - `WAWebMexFetchGroupInfoJobQuery 28997152336593340`
  - `WAWebMexFetchMembershipApprovalRequestsJobQuery 41213668101565839`
  - `WAWebMexFetchReachoutTimelockJobQuery 23983697327930364`
  - `WAWebMexFetchTextStatusListJobQuery 24072923595647473`
  - `WAWebMexGroupStoreAndSendInviteSmsJobMutation 29313771494886407`
  - `WAWebMexGroupStoreInviteSmsJobMutation 26810859745268181`
  - `WAWebMexLogServerSentInviteIntentJobMutation 28486062674347663`
  - `WAWebMexPaymentsPasskeyHasCredentialJobQuery 36878915648418618`
  - `WAWebSignupMetadataQuery 28516250088045061`
  - `WAWebSupportBugReportSubmitMutation 25952242091096312`
  - `WAWebWaffleFXWAMOUpdateUOOMMutation 10031635203620145`

## Path media

Total sekarang: 35

Ditambah (0):
  _(tidak ada)_

Dihapus (0):
  _(tidak ada)_

## Flag / feature string

Total sekarang: 7043

Ditambah (703):
  - `access_denied`
  - `account_performance_section`
  - `account_performance_window_button`
  - `account_provider_name`
  - `add_attachment_button`
  - `add_audience_button`
  - `add_cta_button`
  - `add_funds_wizard`
  - `add_request_info`
  - `admin_key_derivation`
  - `admin_request_required`
  - `admin_shared`
  - `admin_with_member`
  - `advanced_tools_toggle`
  - `after_300s`
  - `after_party_dialog`
  - `after_reading`
  - `agent_permission`
  - `ai_content_inspection_url_enabled`
  - `ai_hatch_connections_contacts_muse_status_enabled`
  - `ai_hatch_forwarding_html_enabled`
  - `ai_hatch_upi_payment_card_web_enabled`
  - `ai_html_viewer_forward_action_enabled`
  - `all_admins_unanswered`
  - `allow_additional_guests`
  - `allow_for_origin`
  - `answer_key_derivation`
  - `answers_opening`
  - `answers_sealing`
  - `ask_meta_ai_media_viewer_1on1`
  - `async_drain`
  - `attachment_catalog_full_catalog_selected`
  - `attachment_catalog_preview_button`
  - `attachment_catalog_product_selected`
  - `attachment_catalog_remove_button`
  - `attachment_document_preview_button`
  - `attachment_document_remove_button`
  - `attachment_ids`
  - `attachment_image_preview_button`
  - `attachment_image_remove_button`
  - _…dan 663 lainnya_

Dihapus (1439):
  - `ab_prop_update`
  - `abprops_not_loaded`
  - `accepted_chip_pinned`
  - `account_access`
  - `account_id`
  - `account_ids`
  - `account_info_set`
  - `acs_config_id`
  - `acs_graphql_issuance_projects`
  - `acs_project`
  - `acs_storage_manager_cached_token`
  - `acs_storage_manager_server_config`
  - `acs_token`
  - `active_chats`
  - `activity_error`
  - `ad_status`
  - `add_non_native_p2m_payment_method`
  - `add_non_native_p2p_payment_method`
  - `add_payment_method_icon`
  - `add_pix_key_deeplink`
  - `add_pix_key_icon`
  - `add_promotion_to_payments`
  - `address_smart_default`
  - `ads_manager_3pd_guidance_card`
  - `aead_id`
  - `after_ask`
  - `after_contacts`
  - `after_lease`
  - `agents_settings_agent_row`
  - `agents_settings_create_button`
  - `agents_settings_create_caption`
  - `agents_settings_description`
  - `agents_settings_drawer`
  - `agents_settings_empty`
  - `agents_settings_error`
  - `agents_settings_header`
  - `agents_settings_illustration`
  - `agents_settings_intro`
  - `agents_settings_learn_more`
  - `agents_settings_list_header`
  - _…dan 1399 lainnya_

