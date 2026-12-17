# ZinniaShark Note for Android Privacy Policy

Document version: 1.2

Effective date: December 9, 2026

Official policy page (Korean): [ZinniaShark Note for Android Privacy Policy](https://dpnzdy.github.io/ZinniaSharkNote/android-app-privacy.html)

## 1. Scope and controller

This policy covers local document processing in ZinniaShark Note for Android, Google Play Pro purchases, and product support. Free editing requires no payment or app account. The app contains no ads. The purchase section below applies to versions that offer Google Play billing.

The [Windows app privacy policy](https://dpnzdy.github.io/ZinniaSharkNote/app-privacy.html) applies to the Windows app. Website visits are covered by the [website privacy notice](https://dpnzdy.github.io/ZinniaSharkNote/privacy.html).

| Item | Details |
|---|---|
| Controller | ZINNIASHARK |
| Representative and privacy contact | Lee Dae-sik (이대식) |
| Address | Unit 404, Jueun Art Villa, 1 Jinmok 2-gil, Okpo-dong, Geoje-si, Republic of Korea |
| Business registration number | 690-07-03662 |
| Inquiries and rights requests | dpnzdy@zinniashark.com |

## 2. On-device processing and your choices

### 2.1 Documents, media and records

If you enable Wi-Fi folder sharing and approve a PC, the app sends that PC the names of subfolders and ADQ files in the selected folder, and the contents of files opened, over an encrypted connection on the same Wi-Fi network. The approved PC can save new ADQ files in the shared folder. Before updating an existing file, the phone backs up the original. In both cases the app reads the file back to verify the write. File sharing begins when you select Start sharing. While sharing, the phone responds to discovery requests on the same Wi-Fi network with its model name and device certificate fingerprint in an unencrypted discovery response. The approval screens display the PC name and phone model. Sharing requires sharing notifications. It continues with the screen off and can be stopped from the notification. Approval for the active connection expires when sharing stops.

Versions that support trusted PC registration keep the name and public key of one separately approved PC and the selected folder’s display name and identifier in app storage excluded from backups on the phone. When you start sharing the same folder again, the registered PC can prove its identity with its key and reconnect without a new connection code. Stopping sharing closes the active connection. Registration remains until you remove it on the phone or clear the app’s data. Removing the registration also stops any active sharing.

The app uses document text, embedded media and document passwords on your Android device to edit, display, play and save documents. It does not automatically upload documents to developer servers or transmit advertising data, visitor analytics or automatic error reports. We do not collect documents for advertising or AI training.

| Information processed or stored on the device | Purpose and management |
|---|---|
| ADQ documents you save and their embedded assets | Editing and preserving documents. The app reads and saves files in the location you select through the system file picker. |
| Current document, selection and undo/redo state | Maintains the current session. The app does not create new automatic recovery copies or guarantee restoration of all unsaved work at next launch. |
| Pre-save copy of the original | One internal copy protects the file immediately before it is overwritten. The next save to the original replaces the copy. You can inspect, export or delete it in backup management. |
| Recent and favorite document metadata and file access permissions | Allows reopening chosen documents. Removing a list entry does not delete the file. Permissions are released when no longer needed, taking related entries and open documents into account. |
| App preferences, including autosave | Retains your editing and saving preferences. |
| Internal media assets and preview cache | Supports display, playback and editing history. Assets may be retained while referenced by the document, undo history or clipboard, and removed when references are released or the cache is cleared. |
| Remaining copies from older development versions | You can explicitly open or delete them. After restoration the old copy is kept until a new file has been saved and verified. |

Internal information is processed in Android app-private storage. Some data exists only in memory. Internal storage, caches and external ADQ files you save have different lifetimes. The developer cannot remotely view or delete your documents, history or passwords.

The app uses the clipboard when you choose copy, cut or paste. It processes shared media when you select ZinniaShark Note as a share target in another app or choose media in the file picker. Subsequent processing by the clipboard, other apps or the selected storage provider is subject to those services and your device settings.

### 2.2 Camera and microphone permissions

The app requests camera permission when you choose to take a photo or record a short video in the app. It requests microphone permission when you start an audio recording or choose to include sound in a video. Captures are processed as document assets that you confirm and insert. They are not automatically sent to developer servers.

You can continue ordinary document editing if you deny permission. You can record silent video without microphone permission. You can change or revoke permissions in Android settings. This may limit the corresponding feature.

### 2.3 Saving, protection and deletion

Periodic autosave is off by default. For a new document, you must first choose a save location. The app also attempts to save when you leave the editor. System interruption, storage errors or pending input composition may prevent completion. Forced termination can lose changes since the last save. A pre-save copy of the original does not recover the latest unsaved input.

Protected documents are saved using the password you specify. Internal media assets use the app’s encrypted storage path. The document password does not encrypt every setting, filename or item of metadata. Checking for external changes, backing up before saving and reading back after saving do not guarantee that the provider has finished saving or synchronizing remotely.

You can manage recent and favorite entries and preferences in the app. Uninstalling the app or clearing its data may remove internal data and access permissions. Reinstallation does not guarantee restoration. You manage and delete external ADQ documents in the storage location you chose. Clearing internal app data is separate from deleting external documents. Before uninstalling, save important work to an external file and verify a separate copy.

The app is configured to disallow Android automatic backup and device-to-device transfer of its app data. This does not delete externally saved files or stop their provider’s backups or synchronization. Behavior may vary by operating system, device manufacturer and storage provider.

### 2.4 External services and support

If you choose cloud storage through the system file picker, that provider’s account, network, synchronization and privacy terms apply. A successful read-back does not confirm synchronization to a server or another device. Google Play, Android, WebView, external links and email apps may communicate and process information under their own terms. Local editing does not guarantee that all external components operate offline.

You can read this policy offline under About in settings. Email support opens a compose window. It does not automatically attach or send documents or diagnostics. The following sections explain how we handle inquiries and optional materials you send.

### 2.5 Google Play Pro purchases and restoration

Google Play processes payments for the Pro lifetime purchase and monthly and annual subscriptions. To verify and restore purchases, the app sends the purchase type and purchase token obtained from Google Play to ZINNIASHARK’s verification service over HTTPS. This may happen when you open the app, make a purchase, or restore purchases. Google Play handles card details and payment methods directly. The app does not send card numbers, Google Account passwords, document contents, or files for purchase verification.

The verification service uses the Google Play Developer API to confirm the product, plan, purchase or subscription status, and expiry, and to acknowledge purchases. It also uses Google Play notifications about changes such as renewals, expirations, and refunds to update access. ZINNIASHARK operates the verification service and purchase records in Google Cloud’s Seoul region. The records may contain a hash of the purchase token, the verification time, the entitlement status, and the eligible product, plan, and expiry. The purchase records do not store the original token.

We use this information to fulfill the purchase contract, including verifying purchases, restoring and managing access, and responding to related inquiries. The records currently have no fixed automatic deletion deadline. We handle retention based on what is needed to restore purchases, verify access, or meet legal retention requirements. To request access or deletion, contact us using the email in section 7. A request to delete our purchase records is separate from canceling a subscription or requesting a refund through Google Play. You can manage subscriptions in Google Play. Google Play processes payments under the [Google Privacy Policy](https://policies.google.com/privacy).

## 3. General support inquiries and optional diagnostic materials

We receive an inquiry when you send it by email. The app does not send documents or diagnostics automatically.

| Category | Information and purpose | Legal basis under the Republic of Korea’s Personal Information Protection Act | Operational retention |
|---|---|---|---|
| General support on use, installation, errors or terms | Reply email address, inquiry and minimum necessary email details to respond and provide requested support | Article 15(1)(4), to the extent necessary to perform a contract or take pre-contractual steps you request | One year after the inquiry closes. Excess personal information is deleted earlier. |
| Optional diagnostics | App and OS versions, error information, redacted screenshots or minimal reproduction copies you separately agree to provide, to reproduce and resolve a specific error | Separate consent to collection and use under Article 15(1)(1) | 90 days after the inquiry closes. Deleted earlier if no longer needed because consent is withdrawn or the purpose is fulfilled. |
| Feedback and suggestions not needed for general support | Reply address and suggestions you agree to provide, to review and respond | Separate consent to collection and use under Article 15(1)(1) | Up to one year after closure. Deleted on withdrawal unless legally required to be retained. |

We do not require your name, phone number, address, original document or document password for general inquiries. Please do not send sensitive information, unique identification numbers or other people’s personal information.

Before sending optional diagnostics or nonessential suggestions, review the information, purposes, periods and overseas transfers in the [optional materials notice](https://dpnzdy.github.io/ZinniaSharkNote/support-consent.html?platform=android). Give separate consent for collection and use and for overseas transfer. Send only the minimum diagnostics requested, in a separate email. Do not repeatedly attach them to general correspondence. Sending an email or visiting the website alone does not constitute separate consent.

You may decline both consent and provision of optional materials and still use free editing and general support. Some problems may be difficult to reproduce without further information. You can withdraw consent by emailing the privacy contact. Unrelated materials and unnecessary materials sent without consent are deleted after minimal review and are not used for further analysis.

## 4. Outsourced inquiry handling and overseas transfers

We use Zoho Mail Lite to receive, store and reply to inquiries. Our contracted processor is ZOHO Corporation Pte Ltd, Singapore, contact privacy@zohocorp.com. Its place of incorporation differs from the mail data center location.

| Item | Transfer and processing details |
|---|---|
| Information transferred | Reply address, name in the sender display name, inquiry text, minimum mail transmission information and diagnostics separately provided with consent |
| Purpose | Receive, store and answer inquiries, process consented diagnostics and suggestions, and maintain and protect the mail service |
| Countries and affiliates | United States: mail storage and service operations (Zoho Technologies). India: possible access as needed for technical support and service operations (Zoho Corporation Pvt. Ltd.). Singapore is the contracted processor’s location and is not identified here as the location of message storage. |
| Timing and method | Network transmission, storage and access when you send an inquiry, when a reply is sent and as needed for service operations |
| Retention and use | The periods in section 3 and the deletion and server recovery periods in section 5 apply. |
| Basis for general support | For outsourced processing and storage necessary to enter into or perform a contract, these details are disclosed in this policy under Article 28-8(1)(3)(a) of the Personal Information Protection Act. |
| Basis for optional diagnostics and nonessential suggestions | Separate consent to overseas transfer under Article 28-8(1)(1), obtained separately from consent to collection and use |
| Refusal or suspension | You may withhold optional materials if you decline overseas transfer. Local editing remains available. You can request suspension, deletion or withdrawal by email. Email support that actually requires transfer may be limited. |

See Zoho’s [group entities](https://www.zoho.com/privacy/zoho-group.html), [privacy FAQ](https://www.zoho.com/privacy/privacy-faq.html) and [service-specific subprocessors](https://www.zoho.com/privacy/sub-processors.html). Providers used by other Zoho products or optional features are not all processors for this mailbox. Before adding a service or changing actual transfer conditions, we check applicability and provide any required notice and obtain any required consent.

We do not sell inquiry information or provide it for advertising or AI training. Apart from entrusted processing and lawful requests, we do not provide it to third parties without a separate basis.

## 5. Retention and destruction

We record the closure date when the response or support work is complete. If we close an inquiry for lack of response, we notify you and record the date of the final notice. We do not repeatedly extend closure dates at our discretion. Reopening the same issue does not automatically extend retention of earlier diagnostics.

When retention expires, we remove the inquiry or diagnostics from all business storage locations, including inbox, sent mail and archives, and empty the relevant items from trash. Diagnostics are managed separately under the 90-day limit. Downloaded working copies follow the same deadline. We also check for quoted or reattached copies in other email.

The mailbox automatically clears spam and trash at 30-day intervals. We do not extend retention by relying on this cycle. We manually remove expired items from trash. Zoho Mail may retain messages removed from trash for another 30 days for server recovery. Operational deletion therefore does not guarantee immediate permanent erasure of every server copy. Recovery copies are not reused for routine support or other purposes. See the [Zoho Mail deletion policy](https://www.zoho.com/mail/help/data-deletion-policy.html).

We do not operate a separate receiving mail client, automatic forwarding, mail exports or external mail backups. Temporary working copies of diagnostics are deleted within the periods above and are separate from the mail provider’s recovery copies. Our use of Mail Lite does not include eDiscovery or long-term legal retention features.

If separate retention is legally required, we determine the applicable law, records and period individually, store them separately and limit use to that purpose. We do not apply a blanket long-term retention exception without a legal basis. We delete electronic materials using the service’s deletion function and shred any printed copies.

## 6. Access restrictions and safeguards

Only the privacy contact handles support inquiries and diagnostics for business purposes. We do not move these materials to personal messaging services or public repositories or request original documents or passwords. We check the requested scope and consent before processing optional diagnostics and promptly remove unnecessary attachments.

Administrative records contain only essential tracking details such as case number, receipt and closure dates, consent confirmation date, scheduled deletion date and deletion confirmation date. We do not duplicate inquiry text, email addresses or attachments in these records. Temporary working copies are not shared with others and follow the same deletion rules as email.

We delete minimal administrative records 30 days after confirmation of the last operational deletion, once the recovery-check purpose ends. Records requiring separate legal retention are segregated only for the applicable scope and period.

## 7. Your rights and children’s information

You can request access, correction, deletion, suspension of processing or withdrawal of consent by emailing dpnzdy@zinniashark.com. After the minimum identity verification needed, we handle requests within applicable statutory periods and procedures. If a restriction applies, we explain why and how to object. We verify authorization for requests made by a representative. You manage local documents on your own device. We cannot delete them remotely.

If collection of optional materials from a child under 14 requires consent, we first obtain and verify consent from a legal representative. We do not request the materials before the necessary verification. Free local editing does not require an app account or registration of personal information.

For privacy infringement counseling and dispute resolution, see the [Korean Privacy Portal](https://www.privacy.go.kr/).

## 8. Changes and previous policies

We announce changes and effective dates on the official policy page and retain previous published versions for reference. Where separate consent is required, notice alone does not replace it. This Android policy applies from December 9, 2026.
