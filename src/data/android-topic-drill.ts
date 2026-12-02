import { interviewQuestions, type InterviewQuestion } from './interview-question-bank';
import type { MobileInterviewPrompt, MobileInterviewSession } from '../engine/mobile-interview';

export const ANDROID_TOPIC_DRILL_TITLE = 'Android Topic Drill';

export interface AndroidTopicDrillTopic {
  id: string;
  title: string;
}

export interface AndroidTopicDrillOption {
  id: 'a' | 'b' | 'c' | 'd';
  text: string;
  explanation: string;
}

export interface AndroidTopicDrillMcq {
  stem: string;
  options: [AndroidTopicDrillOption, AndroidTopicDrillOption, AndroidTopicDrillOption, AndroidTopicDrillOption];
  correctOptionId: AndroidTopicDrillOption['id'];
}

export interface AndroidTopicDrillMapping {
  sourceQuestion: InterviewQuestion;
  sourceQuestionId: string;
  sourceDisplayId: string;
  sourceAnswerStatus: 'text' | 'image-only' | 'missing';
  drillQuestionId: string;
  topicId: string;
  topicTitle: string;
  mcq: AndroidTopicDrillMcq;
}

const androidQuestions = interviewQuestions.filter((question) => question.categoryId === 'android');
const topicTitles = [...new Set(androidQuestions.map((question) => question.topicPath).filter(
  (topic): topic is string => Boolean(topic),
))];
export const ANDROID_TOPIC_DRILL_TOPICS: AndroidTopicDrillTopic[] = topicTitles.map((title) => ({
  id: `android-${slugify(title)}`,
  title,
}));

const authoredAnswerOverrides: Record<string, string> = {
  A001: 'The source material identifies Android 17 as its latest release; verify the current release separately because Android versions change over time.',
  A002: 'Android platform architecture is a layered software stack that includes the Linux kernel, hardware abstraction layer, native libraries and Android Runtime, application framework, and apps.',
  A003: 'Gradle compiles the app code and resources, D8/R8 processes bytecode, and the Android build tools package the result as an APK or Android App Bundle.',
  A004: 'Modern Android app architecture separates UI and data responsibilities, commonly using lifecycle-aware ViewModels and repositories; a domain layer is optional.',
  A006: 'ART means Android Runtime. It executes DEX bytecode and uses compilation and runtime optimizations such as AOT/JIT compilation and garbage collection.',
  A007: 'ADB (Android Debug Bridge) is a command-line client-server tool for communicating with an Android device or emulator, including installing apps, running shell commands, and transferring files.',
  A008: 'DDMS (Dalvik Debug Monitor Server) was a legacy Android Studio/SDK debugging tool for inspecting processes, logs, threads, heap, and files on a device or emulator; its functions are now provided by newer Android Studio tools.',
  A009: 'The Android SDK provides the tools and APIs used to build Android apps. The NDK adds native C/C++ development and JNI interoperability when native code is required.',
  A010: 'SOLID comprises Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, and Dependency Inversion.',
  A012: 'An Activity represents a UI screen. Its main lifecycle callbacks are onCreate, onStart, onResume, onPause, onStop, and onDestroy; onRestart precedes onStart when returning from the stopped state.',
  A014: 'The four classic Android application components are Activities, Services, Broadcast Receivers, and Content Providers.',
  A016: 'When a new full-screen Activity opens, the current Activity is paused. The new one is created, started, and resumed; the previous Activity is stopped once it is fully obscured.',
  A017: 'When Back finishes the top Activity, it is paused and stopped, then destroyed. The Activity beneath it is restarted, started, and resumed.',
  A019: 'Pressing Home normally moves the foreground Activity through onPause and onStop. Returning to it calls onRestart, onStart, and onResume.',
  A020: 'A configuration change such as rotation normally recreates the Activity: the old instance stops and is destroyed, then a new instance is created and resumed. Save small UI state for restoration.',
  A023: 'Use the Fragment Result API to send a result between Fragments. The receiving Fragment registers a listener with a LifecycleOwner, and the sender publishes a Bundle with a request key.',
  A025: 'SavedStateHandle stores small UI-state values that can be restored after process death. A ViewModel survives configuration changes but is not, by itself, retained after process death.',
  A026: 'setContentView is normally called in onCreate to create the Activity UI once for that Activity instance. onStart can run again whenever the Activity returns to the foreground, so placing it there may unnecessarily recreate the view hierarchy.',
  A028: 'GIS means Geographic Information System: software for collecting, managing, analyzing, and displaying location-based data, often shown on Android maps.',
  A029: 'Obtain SensorManager, query getDefaultSensor(type) or getSensorList, register a SensorEventListener with an appropriate sampling period while the screen is active, and unregister it when no longer needed.',
  A030: 'A deep link is a URI that opens a specific app destination. Declare a matching intent filter, read and validate the incoming Intent data, and use verified Android App Links for supported HTTPS links.',
  A034: 'Release lifecycle-bound references: unregister receivers and listeners, cancel work where appropriate, and avoid retaining an Activity or View in longer-lived objects.',
  A035: 'A WeakReference refers to an object without keeping it strongly reachable. The referent may be garbage-collected, after which get() returns null.',
  A033: 'Profile before optimizing. Keep expensive work off the main thread, minimize unnecessary layout and allocation work, use efficient list binding, cache or load data appropriately, and avoid overdraw.',
  A045: 'A NinePatch is a specially marked PNG that defines stretchable and content regions, allowing Android to resize backgrounds while preserving selected areas such as corners.',
  A049: 'Use RecyclerView’s ViewHolder recycling, update lists with DiffUtil or ListAdapter, keep onBindViewHolder lightweight, and load images asynchronously with an image-loading library.',
  A050: 'An OkHttp Interceptor can inspect and modify requests and responses, add headers, log calls, and in some cases retry or transform a call.',
  A056: 'Clean Architecture separates policy from implementation and directs source dependencies inward toward stable business rules; UI, data, and frameworks are outer layers.',
  A078: 'The Android compileOptions block sets Java source and target compatibility and can enable core-library desugaring; Kotlin bytecode compatibility is configured separately.',
  A082: 'ProGuard is a Java bytecode shrinker, optimizer, and obfuscator. Android builds commonly use R8 for these tasks while continuing to use ProGuard-format keep rules.',
  A108: 'Provide translated string resources in locale-specific resource directories, such as values-fr or values-ta, and let Android select them for the active locale. Support per-app language settings where required.',
  A145: 'Compose is named for composing UI from small reusable functions rather than building screens primarily through View-class inheritance.',
  A038: 'Do not update UI Views directly from a Service. Publish state through a lifecycle-aware stream such as a ViewModel StateFlow/LiveData, or use a bound-service callback when direct binding is required.',
  A041: 'A PendingIntent is a token that lets another process, such as the system notification service, execute a predefined Intent with the app’s identity and permissions.',
  A042: 'For deferrable, persistent work on modern Android, use WorkManager. Use a foreground service for ongoing user-visible work and an alarm only when time-critical scheduling is required.',
  A043: 'Older Android versions allowed background Services more freely, but persistent deferrable work is better scheduled with WorkManager; use a foreground Service for user-visible ongoing work.',
  A044: 'Serializable uses Java object serialization. Parcelable is designed for efficient Android IPC and Intent/Bundle transport; use Parcelable for Android component boundaries when appropriate.',
  A052: 'A ContentProvider exposes structured app data through content:// URIs and a standard query/insert/update/delete API, with optional permissions for sharing data across apps.',
  A053: 'MVVM separates the Model (data/domain), View (UI), and ViewModel (UI state and presentation logic). The View observes ViewModel state and forwards user events.',
  A055: 'In MVC, a Controller handles input and coordinates the Model and View. In MVP, a Presenter coordinates them through a View contract, keeping presentation logic outside the View.',
  A064: 'In a task-list MVVM example, the View renders tasks and forwards actions, the ViewModel exposes screen state, the Repository handles data operations, and the Model represents task data.',
  A067: 'A Handler posts Runnables or Messages to a Looper’s queue. A Handler associated with the main Looper can schedule work on the UI thread; it does not itself create a thread.',
  A072: 'A ConstraintLayout Guideline is an invisible horizontal or vertical alignment reference. Views can be constrained to it, including at a fixed offset or percentage position.',
  A080: 'The android:exported manifest attribute controls whether components can be launched by other apps. Components with intent filters must declare it explicitly on Android 12 and later.',
  A084: 'On a server, TLS certificate binding associates a certificate with a host/port endpoint. This is server configuration, unlike client-side certificate or public-key pinning.',
  A085: 'Certificate pinning makes a client trust only a configured certificate or public key in addition to normal TLS validation. Android apps can configure pins with Network Security Configuration or an HTTP client such as OkHttp; plan backup pins and rotation.',
  A088: 'Protect sensitive data with HTTPS, minimize what is stored, encrypt local data with keys protected by Android Keystore, avoid hard-coded secrets, and enforce least-privilege access.',
  A090: 'Android Jetpack is a collection of libraries and guidance, including Lifecycle, ViewModel, Navigation, Room, WorkManager, DataStore, and Jetpack Compose.',
  A091: 'Common Jetpack libraries include Lifecycle, ViewModel, Navigation, Room, WorkManager, DataStore, Paging, and Jetpack Compose; choose components that fit the app.',
  A101: 'Observe a WorkRequest’s WorkInfo with getWorkInfoByIdLiveData or the Flow API. To report intermediate progress, the Worker publishes progress data with setProgressAsync or setProgress.',
  A107: 'For repeatable, inexact work, use PeriodicWorkRequest (minimum interval 15 minutes). For a specific clock time such as noon, use AlarmManager and follow exact-alarm and notification-permission requirements.',
  A120: 'Room’s core components are an @Database class, @Entity data classes, and @Dao interfaces that define database operations.',
  A122: 'Jetpack Security Crypto provides encrypted file and preference APIs backed by Android Keystore keys. Check current library guidance before adopting legacy EncryptedSharedPreferences APIs.',
  A123: 'Jetpack Compose is declarative and state-driven: composables describe UI from state, state changes trigger recomposition, and events flow back to the state owner.',
  A127: 'With unidirectional data flow, state flows down from the state owner to the UI, while user events flow upward to update that state.',
  A133: 'LaunchedEffect starts a coroutine tied to the composable’s presence. It is cancelled when the composable leaves composition and restarts when its keys change.',
  A135: 'DisposableEffect is for registering resources or listeners that require cleanup. Its onDispose block runs when the effect leaves composition or its keys change; use LaunchedEffect for composition-scoped coroutines.',
  A141: 'CompositionLocal provides a value to composables below a provider in the composition tree without passing it through every parameter. Use it sparingly for cross-cutting values such as themes.',
  A142: 'Compose navigation is commonly implemented with Navigation Compose using a NavHost, NavController, and destination routes; simple screens can also navigate through callbacks owned by their parent.',
  A151: 'Core Compose UI building blocks include composable functions, modifiers, state, and layout composables such as Row, Column, and Box.',
  A155: 'Row places children horizontally, Column places them vertically, and Box stacks or overlays children within the same area.',
  A158: 'Recomposition re-executes composables that read changed observable state so Compose can update the affected UI. It does not mean the entire UI is always rebuilt.',
  A161: 'Navigation Compose uses a NavController to move among route destinations hosted by a NavHost and to maintain the navigation back stack.',
  A164: 'LaunchedEffect runs a coroutine when it enters composition, cancels it when it leaves, and restarts it when a key changes; it is not inherently a one-time-only effect.',
  A167: 'remember retains a value across recompositions while its call remains in the composition. Use rememberSaveable when that value must also survive supported saved-state events.',
  A173: 'Compose side-effect APIs include LaunchedEffect, DisposableEffect, SideEffect, produceState, and rememberCoroutineScope; choose one based on the effect’s lifecycle and cleanup needs.',
  A182: 'Dagger @Provides marks a module function that constructs and returns a dependency. Use @Binds for an abstract interface-to-implementation binding when no construction logic is needed.',
  A185: 'Place @HiltAndroidApp on the Application subclass to trigger Hilt component generation and application-level dependency setup.',
  A188: 'Firebase Analytics, AppsFlyer, CleverTap, and New Relic are examples used for product analytics, attribution, engagement, or performance monitoring.',
  A189: 'A login flow validates input, invokes an authentication repository, exposes loading/success/error state to the UI, stores credentials securely when needed, and navigates to Home only after successful authentication.',
  A190: '@Composable fun Counter() { var count by remember { mutableStateOf(0) }; Button(onClick = { count++ }) { Text("$count") } }',
  A191: 'Use a private constructor and a volatile static instance with synchronized double-checked locking, or use the initialization-on-demand holder idiom to safely publish one instance.',
  A192: 'In Java, create and start a Thread with a Runnable or lambda, for example: new Thread(() -> doWork()).start(). On Android, prefer an Executor or a lifecycle-aware/background-work API for production tasks.',
  A193: 'Enums represent a fixed set of singleton constants. Sealed classes represent a closed set of subclasses and can carry different data in each subtype.',
  A194: 'object AppConfig { val baseUrl = "https://api.example.com" }',
  A195: 'Use withContext(Dispatchers.IO) inside a suspend function to perform blocking I/O and return its String result. async returns Deferred<T> and must be awaited; launch returns Job and does not return a result.',
  A196: 'Kotlin enum classes can declare a companion-object function. Add @JvmStatic to expose that function as a Java static method when Java callers require it.',
};

const answerForSource = new Map<string, string>();
for (const question of androidQuestions) {
  const displayId = question.displayId ?? question.id;
  const answer = authoredAnswerOverrides[displayId]
    ?? (displayId === 'A027'
    ? authoredFallbackAnswer(question)
    : question.answerMarkdown.trim());
  if (answer) {
    answerForSource.set(question.id, answer);
  } else {
    answerForSource.set(question.id, authoredFallbackAnswer(question));
  }
}

function authoredFallbackAnswer(question: InterviewQuestion): string {
  switch (question.displayId) {
    case 'A048':
      return 'A View is a single UI element responsible for drawing and handling input. A ViewGroup is a specialized View that acts as a container and measures, lays out, and draws its child Views.';
    case 'A071':
      return 'Set the relevant dimension to 0dp (match constraints), constrain both sides, and use layout_constraintWidth_percent or layout_constraintHeight_percent with a fraction from 0 to 1.';
    case 'A027':
      return 'Android has no fixed sensor count; apps should query SensorManager because available sensors depend on device hardware. Common types include accelerometer, gyroscope, proximity, light, and magnetic-field sensors.';
    case 'A180':
      return 'Use constructor injection for dependencies in code the team owns; let the DI framework provide that implementation.';
    default:
      throw new Error(`Android topic drill source question ${question.id} has no answer.`);
  }
}

function conciseAnswer(answer: string): string {
  const plainText = answer.replace(/\s+/g, ' ').trim();
  if (plainText.length <= 280) return plainText;
  const sentence = plainText.match(/^.{1,280}?[.!?](?:\s|$)/)?.[0].trim();
  return sentence ?? `${plainText.slice(0, 277).trimEnd()}...`;
}

type AuthoredDistractor = Pick<AndroidTopicDrillOption, 'text' | 'explanation'>;

const authoredDistractorsByDisplayId: Record<string, [AuthoredDistractor, AuthoredDistractor, AuthoredDistractor]> = {
  A001: [
    { text: 'Android 16 (Baklava)', explanation: 'This is an earlier Android release than the version identified in the source material.' },
    { text: 'Android 15 (Vanilla Ice Cream)', explanation: 'This is an earlier Android release than the version identified in the source material.' },
    { text: 'Android 14 (Upside Down Cake)', explanation: 'This is an earlier Android release than the version identified in the source material.' },
  ],
  A002: [
    { text: 'Android architecture is a single UI toolkit that runs only inside an Activity.', explanation: 'An Activity is an app component; Android platform architecture is a layered system stack.' },
    { text: 'Android architecture is a database layer that replaces the Linux kernel and Android Runtime.', explanation: 'The kernel and runtime are layers of the Android platform; a database is not a replacement for them.' },
    { text: 'Android architecture is a Gradle setting used to sign APKs.', explanation: 'Gradle build configuration is separate from the Android platform architecture.' },
  ],
  A003: [
    { text: 'Gradle packages source files into an APK before code and resources are compiled.', explanation: 'The build must compile and process the app before the resulting artifacts can be packaged.' },
    { text: 'AAPT compiles Kotlin source code, while Gradle only signs the final APK.', explanation: 'AAPT processes Android resources; Gradle orchestrates the build and Kotlin compilation is handled by the Kotlin compiler.' },
    { text: 'R8 converts compiled DEX bytecode back into Kotlin source before packaging.', explanation: 'R8 optimizes or shrinks compiled bytecode; it does not decompile DEX into Kotlin source.' },
  ],
  A006: [
    { text: 'ART is the command-line bridge used by a computer to communicate with a device.', explanation: 'That describes ADB; ART is the runtime that executes Android app code.' },
    { text: 'ART is the Android UI toolkit responsible for drawing Activity layouts.', explanation: 'UI rendering is handled by Android framework and UI libraries, not Android Runtime.' },
    { text: 'ART is a desktop-only compiler and does not run on Android devices.', explanation: 'ART is part of the Android platform runtime on the device.' },
  ],
  A007: [
    { text: 'DDMS is the command-line client-server bridge for installing apps and running shell commands on devices.', explanation: 'That describes ADB; DDMS was a legacy graphical debugging monitor.' },
    { text: 'Fastboot is the Android Studio profiler for inspecting CPU, memory, and network usage.', explanation: 'Fastboot communicates with a device bootloader; Android Studio Profiler provides performance traces.' },
    { text: 'Android Studio Profiler is a command-line tool for managing device bootloader partitions.', explanation: 'The Profiler analyzes app performance; it does not manage bootloader partitions.' },
  ],
  A008: [
    { text: 'ADB is a command-line client-server tool for communicating with a device or emulator.', explanation: 'That describes Android Debug Bridge, not the legacy Dalvik Debug Monitor Server.' },
    { text: 'Android Studio Profiler is the legacy tool that exposes a device file system and process list through DDMS.', explanation: 'The Profiler focuses on app performance; DDMS was a separate legacy debugging monitor.' },
    { text: 'Fastboot is the Android Studio interface for viewing app threads, heap, and logs.', explanation: 'Fastboot is used for bootloader communication, not process and heap inspection.' },
  ],
  A009: [
    { text: 'The SDK is only for native C/C++ code, while the NDK provides Kotlin and Java framework APIs.', explanation: 'The roles are reversed: the SDK is the standard Android app development kit, while the NDK supports native code.' },
    { text: 'The NDK replaces Gradle and is required for every Android app.', explanation: 'The NDK is optional and does not replace the Android build system.' },
    { text: 'The SDK is a device emulator, while the NDK is the Android package installer.', explanation: 'Neither toolkit is defined by those roles; they provide development tools and APIs.' },
  ],
  A010: [
    { text: 'A class should have one responsibility; subclasses may not change expected base behavior; modules should depend on abstractions.', explanation: 'This omits and misstates several SOLID principles, including Open/Closed and Interface Segregation.' },
    { text: 'High-level modules should depend directly on low-level implementations, and interfaces should expose every operation.', explanation: 'This contradicts Dependency Inversion and Interface Segregation.' },
    { text: 'A class should be closed to extension and open to modification.', explanation: 'The Open/Closed Principle says the opposite: open for extension, closed for modification.' },
  ],
  A033: [
    { text: 'Run all database, image-decoding, and network operations synchronously on the main thread to avoid scheduling overhead.', explanation: 'Blocking I/O and expensive computation on the main thread can freeze the UI and cause application-not-responding errors.' },
    { text: 'Disable view recycling and rebuild every visible list item from scratch after each data change.', explanation: 'Reusing views and updating only changed items reduces unnecessary layout and binding work.' },
    { text: 'Increase memory use and nested layout depth without profiling, since more allocations always make rendering faster.', explanation: 'Excess allocation and deep layouts can worsen performance; measure bottlenecks before choosing an optimization.' },
  ],
  A045: [
    { text: 'A regular PNG contains stretchable regions that Android automatically infers from its color values.', explanation: 'A standard PNG does not define NinePatch stretch and content regions.' },
    { text: 'A NinePatch is a vector drawable whose paths are scaled independently at runtime.', explanation: 'NinePatch is a bitmap format with marked regions, not a vector drawable.' },
    { text: 'A NinePatch is a layout container that arranges child Views in nine positions.', explanation: 'NinePatch describes how a bitmap background can stretch; it is not a ViewGroup or layout.' },
  ],
  A049: [
    { text: 'Call notifyDataSetChanged after every bind and recreate the adapter for each row.', explanation: 'Frequent full refreshes and adapter recreation cause unnecessary work and interfere with efficient list updates.' },
    { text: 'Disable ViewHolder recycling so every item keeps a permanently allocated View.', explanation: 'RecyclerView performance relies on reusing ViewHolders instead of retaining a separate View for every row.' },
    { text: 'Decode full-size images and perform network requests synchronously inside onBindViewHolder.', explanation: 'Expensive I/O and image decoding in binding can block scrolling; use asynchronous image loading and cached data.' },
  ],
  A050: [
    { text: 'An Interceptor only converts JSON responses into Kotlin data classes and cannot inspect requests.', explanation: 'JSON conversion is typically handled by a converter; interceptors can inspect and modify HTTP requests and responses.' },
    { text: 'An Interceptor schedules persistent background work whenever a request fails.', explanation: 'Scheduling persistent work is a separate concern; an interceptor participates in the OkHttp call chain.' },
    { text: 'An Interceptor can only configure TLS pins and is forbidden from changing headers or responses.', explanation: 'Interceptors have broader request/response inspection and transformation capabilities.' },
  ],
  A056: [
    { text: 'Place presentation, business rules, database access, and networking in one Activity so every layer can access every other layer.', explanation: 'Clean Architecture separates responsibilities and keeps business rules independent from UI and infrastructure details.' },
    { text: 'Make business rules depend directly on Android framework classes and database implementations.', explanation: 'The dependency rule points inward toward stable policy; frameworks and data implementations belong on outer layers.' },
    { text: 'Require every feature to use one global singleton database and prohibit interfaces between layers.', explanation: 'Clean Architecture does not require global singletons and commonly uses boundaries or abstractions between layers.' },
  ],
  A078: [
    { text: 'The compileOptions block selects the minimum Android API level supported by the installed app.', explanation: 'The minimum supported Android version is configured with minSdk, not Java compileOptions.' },
    { text: 'The compileOptions block chooses which Java compiler version runs Gradle and builds the project.', explanation: 'It configures Java source and target compatibility; the build JDK is configured separately.' },
    { text: 'The compileOptions block sets Kotlin bytecode compatibility for every Kotlin source file.', explanation: 'Kotlin JVM target configuration is separate from Java compileOptions.' },
  ],
  A080: [
    { text: 'android:exported determines whether a component runs in a separate operating-system process.', explanation: 'The android:process attribute controls process placement; android:exported controls whether other apps can launch a component.' },
    { text: 'android:exported grants the app permission to install packages from unknown sources.', explanation: 'Package-install permissions are unrelated; exported controls external launchability of a component.' },
    { text: 'android:exported enables or disables a component only within its own application.', explanation: 'The android:enabled attribute controls whether a component is enabled; exported concerns access from outside the app.' },
  ],
  A082: [
    { text: 'ProGuard encrypts the complete APK so that no one can inspect or decompile the app.', explanation: 'ProGuard/R8 shrink, optimize, and obfuscate bytecode; they do not encrypt the APK or prevent all reverse engineering.' },
    { text: 'ProGuard configures HTTPS and pins the server certificate for every network request.', explanation: 'TLS and certificate pinning are networking security concerns, not ProGuard’s role.' },
    { text: 'ProGuard removes API keys from the application and securely stores them on a server.', explanation: 'Obfuscation cannot make embedded secrets safe; sensitive secrets should not be shipped in the client app.' },
  ],
  A108: [
    { text: 'Create a separate APK for every language and ask users to install the matching package.', explanation: 'Android resource qualifiers allow one app package to provide translations selected for the active locale.' },
    { text: 'Hard-code translated strings in Activities and switch languages by restarting the device.', explanation: 'User-facing text should be localized through resources and locale settings, not hard-coded in UI code.' },
    { text: 'Use WorkManager to download every translation at app startup and replace the operating-system locale.', explanation: 'WorkManager schedules background work; Android localization is normally provided through locale-aware resources and app locale configuration.' },
  ],
  A145: [
    { text: 'Because it combines Java and Kotlin files into a single APK during Gradle compilation.', explanation: 'The name refers to how UI is built, not how source files are packaged.' },
    { text: 'Because every Compose screen is authored in XML and converted into a View hierarchy.', explanation: 'Compose describes UI with composable functions rather than requiring XML layouts.' },
    { text: 'Because it combines separate Activities into one process whenever the app launches.', explanation: 'Activity process management is unrelated to the name Jetpack Compose.' },
  ],
  A014: [
    { text: 'Activities, Fragments, Intents, and Views.', explanation: 'Fragments, Intents, and Views are important Android APIs but are not the four classic application component types.' },
    { text: 'Activities, Services, ContentProviders, and ViewGroups.', explanation: 'ViewGroups are UI containers; Broadcast Receivers are the fourth classic application component.' },
    { text: 'Activities, Services, Broadcast Receivers, and Application objects.', explanation: 'Application is an app-level class, not one of the four classic component types; Content Providers complete the set.' },
  ],
  A025: [
    { text: 'A permanent database for storing large records and files across app upgrades.', explanation: 'SavedStateHandle is for small restorable UI state, not durable application data storage.' },
    { text: 'A mechanism that keeps a ViewModel alive after the app process has been killed without saving any state.', explanation: 'A ViewModel alone does not survive process death; SavedStateHandle restores saved values into a recreated ViewModel.' },
    { text: 'A replacement for a ViewModel that should hold the entire screen and all large UI assets.', explanation: 'SavedStateHandle complements a ViewModel and should not be used for large objects or the full screen model.' },
  ],
  A026: [
    { text: 'Call setContentView from onStart so the entire view hierarchy is recreated every time the Activity becomes visible.', explanation: 'onStart can run multiple times for one Activity instance; creating the UI in onCreate avoids unnecessary recreation.' },
    { text: 'Call setContentView from onResume so views are reinflated before every user interaction.', explanation: 'onResume can run repeatedly and should not be used to rebuild the Activity view hierarchy.' },
    { text: 'Call setContentView from onDestroy to release the Activity views.', explanation: 'onDestroy is for teardown; it is too late to create the UI there.' },
  ],
  A028: [
    { text: 'General Internet Service: a protocol for transferring data between Android apps.', explanation: 'GIS is a geographic information concept, not a network protocol.' },
    { text: 'Graphical Interface System: the Android framework for drawing application screens.', explanation: 'Android UI rendering is not what GIS refers to.' },
    { text: 'Global Identity Service: an authentication system for Google accounts.', explanation: 'GIS concerns geographic information and mapping, not user authentication.' },
  ],
  A029: [
    { text: 'Use LocationManager.getDefaultSensor and a LocationListener to read accelerometer values.', explanation: 'LocationManager reports location; sensor hardware is queried and observed through SensorManager and SensorEventListener.' },
    { text: 'Call SensorManager.getSensorList to start continuous readings; no listener registration is needed.', explanation: 'getSensorList enumerates available sensors but does not subscribe the app to sensor events.' },
    { text: 'Create SensorEvent objects and read their values synchronously from the main thread.', explanation: 'SensorEvent values are delivered by the framework to a registered listener; apps should not fabricate readings.' },
  ],
  A030: [
    { text: 'A deep link is a BroadcastReceiver action that launches an app without matching a URI.', explanation: 'Deep links route URI data to an app destination through a matching intent filter or App Link configuration.' },
    { text: 'A deep link is a PendingIntent that schedules a notification for a future time.', explanation: 'PendingIntent lets another process execute an Intent; it is not the URI-based routing mechanism itself.' },
    { text: 'A deep link stores a destination in SharedPreferences and polls for it when the app opens.', explanation: 'Deep links deliver destination data through an incoming Intent rather than polling local preferences.' },
  ],
  A035: [
    { text: 'A strong reference that guarantees the object remains available until the reference is cleared.', explanation: 'A strong reference keeps an object reachable; a WeakReference does not prevent garbage collection.' },
    { text: 'A reference that prevents garbage collection until the owning Activity is destroyed.', explanation: 'A WeakReference provides no such lifetime guarantee; the referent can be collected whenever it is otherwise unreachable.' },
    { text: 'A reference whose get() method always returns the object, even after it has been collected.', explanation: 'After the referent is garbage-collected, WeakReference.get() returns null.' },
  ],
  A052: [
    { text: 'A component that starts another Activity by sending an Intent.', explanation: 'That is a common use of an Intent; a ContentProvider exposes structured data through content URIs.' },
    { text: 'A wrapper that lets one app directly open another app’s private SQLite database file.', explanation: 'Apps do not directly open another app’s private database; a provider exposes permitted data through its API.' },
    { text: 'A key-value store that can only be read by the app that created it.', explanation: 'That describes private preferences more closely; a ContentProvider can expose data to authorized clients.' },
  ],
  A174: [
    { text: 'A synchronous object-serialization framework for Java.', explanation: 'RxJava is for reactive asynchronous/event-based streams, not object serialization.' },
    { text: 'An Android UI toolkit for declaring layouts and widgets.', explanation: 'That describes UI frameworks, not RxJava’s stream-processing model.' },
    { text: 'A relational database engine that replaces SQLite.', explanation: 'RxJava handles asynchronous data streams; it is not a database.' },
  ],
  A175: [
    { text: 'Handle failures in onNext because RxJava sends exceptions as ordinary values.', explanation: 'Errors are delivered through the stream’s error channel, not as ordinary onNext values.' },
    { text: 'Omit an error consumer because RxJava silently ignores all stream failures.', explanation: 'Unconsumed errors can become undeliverable errors; subscribers should handle failures deliberately.' },
    { text: 'Retry every failed request forever without a limit or backoff.', explanation: 'Unbounded retries can overload a service and should not replace explicit error handling.' },
  ],
  A176: [
    { text: 'Convert every exception into a successful empty result without recording or reporting it.', explanation: 'A custom mapper should preserve useful error meaning; silently turning every failure into success hides defects.' },
    { text: 'Use onNext to receive Throwable values emitted through RxJava’s error channel.', explanation: 'Stream failures arrive through onError or an error operator, not as ordinary onNext values.' },
    { text: 'Retry the same request indefinitely whenever the error mapper runs.', explanation: 'Mapping an error to an app-level result is distinct from retrying; retries need an explicit bounded policy.' },
  ],
  A177: [
    { text: 'A class constructs every dependency internally instead of receiving them.', explanation: 'Constructing dependencies internally is the tight coupling dependency injection aims to reduce.' },
    { text: 'A requirement that every class inherit from a global base class.', explanation: 'Dependency injection is about supplying dependencies, not enforcing an inheritance hierarchy.' },
    { text: 'A rule that all dependencies must be global singletons.', explanation: 'Dependencies can have different lifetimes; dependency injection does not require global singletons.' },
  ],
  A178: [
    { text: 'It makes each class create its own concrete dependencies, which prevents substitution in tests.', explanation: 'That increases coupling rather than improving testability or modularity.' },
    { text: 'It requires every dependency to be a process-wide singleton.', explanation: 'Dependency injection does not require singleton scope; lifetimes are chosen based on the dependency.' },
    { text: 'It replaces interfaces with inheritance and prevents implementations from being swapped.', explanation: 'Dependency injection commonly makes implementations easier to substitute, including in tests.' },
  ],
  A179: [
    { text: 'No. A singleton cannot be provided by a dependency-injection container.', explanation: 'DI containers can provide a single scoped instance; singleton scope is a common DI binding.' },
    { text: 'Yes, but only if every singleton is stored in a public static field.', explanation: 'A DI framework can manage singleton scope without requiring public global fields.' },
    { text: 'Yes, and every injection request must create a new singleton instance.', explanation: 'Creating a new instance for every request contradicts singleton scope.' },
  ],
  A184: [
    { text: 'Hilt replaces Dagger with runtime reflection and does not generate code at compile time.', explanation: 'Hilt builds on Dagger and uses generated components rather than replacing it with runtime reflection.' },
    { text: 'Hilt is an Android database library for generating Room entities.', explanation: 'Room handles persistence; Hilt handles dependency injection.' },
    { text: 'Hilt requires each Activity to construct and store all dependencies manually.', explanation: 'Hilt is intended to reduce manual dependency wiring in Android classes.' },
  ],
  A185: [
    { text: '@AndroidEntryPoint on the Application subclass.', explanation: '@AndroidEntryPoint marks Android classes that receive injection; @HiltAndroidApp belongs on the Application subclass.' },
    { text: '@Inject on the Application subclass.', explanation: '@Inject marks an injectable constructor, field, or method; it does not initialize Hilt components for the app.' },
    { text: '@InstallIn(SingletonComponent::class) on the Application subclass.', explanation: '@InstallIn configures the component for a Hilt module; it does not initialize Hilt on the Application.' },
  ],
  A186: [
    { text: 'It changes feature flags and app behavior remotely without publishing a new app version.', explanation: 'That describes Firebase Remote Config, not crash reporting.' },
    { text: 'It delivers push notifications to registered devices.', explanation: 'That is Firebase Cloud Messaging’s role; Crashlytics reports crashes and non-fatal errors.' },
    { text: 'It stores relational app data in a cloud-hosted SQLite database.', explanation: 'Crashlytics is a diagnostics service, not a database.' },
  ],
  A187: [
    { text: 'It records crash stack traces and non-fatal exceptions.', explanation: 'That is Firebase Crashlytics; Remote Config delivers remotely managed configuration values.' },
    { text: 'It sends push notifications to app installations.', explanation: 'That is Firebase Cloud Messaging’s role.' },
    { text: 'It authenticates users and manages sign-in credentials.', explanation: 'That is Firebase Authentication, not Remote Config.' },
  ],
  A188: [
    { text: 'Room, Retrofit, WorkManager, and Hilt.', explanation: 'These are app architecture, networking, background-work, and DI libraries—not analytics and attribution tools.' },
    { text: 'ConstraintLayout, ViewModel, LiveData, and Navigation.', explanation: 'These are UI or architecture components, not analytics services.' },
    { text: 'ADB, AAPT, D8, and R8.', explanation: 'These are development/build tools, not tools for measuring app usage or attribution.' },
  ],
  A189: [
    { text: 'Navigate to Home immediately, then call the authentication API and show any errors on the login screen afterward.', explanation: 'The app should wait for authentication success before navigating to the protected Home screen.' },
    { text: 'Store the user’s password in plain text and let the Activity call the server directly.', explanation: 'Plain-text credential storage and networking directly in the Activity are unsafe and tightly coupled.' },
    { text: 'Treat every server response as success and ignore loading and error states.', explanation: 'A robust login flow must represent loading, success, and failure distinctly.' },
  ],
  A190: [
    { text: '@Composable fun Counter() { var count = 0; Button(onClick = { count++ }) { Text("$count") } }', explanation: 'A plain local variable is recreated when the composable recomposes, so its value is not retained.' },
    { text: '@Composable fun Counter() { val count = remember { 0 }; Button(onClick = { count++ }) { Text("$count") } }', explanation: 'The remembered value is immutable and is not observable state, so it cannot be incremented or trigger recomposition.' },
    { text: '@Composable fun Counter() { var count by mutableStateOf(0); Button(onClick = { count++ }) { Text("$count") } }', explanation: 'Creating mutable state directly in the composable body recreates it during recomposition; remember it.' },
  ],
  A191: [
    { text: 'Use double-checked locking but declare instance without volatile and synchronize only the first null check.', explanation: 'Without safe publication and correct synchronization, another thread can observe an incompletely constructed instance.' },
    { text: 'Keep a public constructor and create a new instance each time getInstance is called.', explanation: 'That does not enforce a single shared instance.' },
    { text: 'Use an unsynchronized lazy static field and return it immediately.', explanation: 'Concurrent calls can create and publish multiple instances.' },
  ],
  A192: [
    { text: 'new Thread(() -> doWork()).run();', explanation: 'Calling run executes the task on the current thread; start is required to launch a new thread.' },
    { text: 'new Thread(() -> doWork());', explanation: 'This constructs a Thread but never starts it.' },
    { text: 'Thread.sleep(1000); doWork();', explanation: 'Sleeping does not move work to a background thread.' },
  ],
  A193: [
    { text: 'Enums allow each constant to define a different subclass with arbitrary state; sealed classes allow only singleton constants.', explanation: 'This reverses the distinction: enum constants form a fixed set, while sealed hierarchies can have data-bearing subclasses.' },
    { text: 'Enums are open to unlimited external subclasses, while sealed classes can only contain integer values.', explanation: 'Enums are not open class hierarchies, and sealed subclasses are not restricted to integers.' },
    { text: 'Enums and sealed classes are identical; both can only represent a fixed list of singleton objects.', explanation: 'Sealed classes can represent a closed set of different types, including data classes with values.' },
  ],
  A194: [
    { text: 'class AppConfig { val baseUrl = "https://api.example.com" }', explanation: 'A class can be instantiated multiple times; it does not create one language-managed singleton.' },
    { text: 'fun AppConfig() = AppConfig()', explanation: 'A factory function can return new instances and does not declare a Kotlin singleton.' },
    { text: 'companion object AppConfig { val baseUrl = "https://api.example.com" }', explanation: 'A companion object is a singleton associated with a class, but it is not the top-level singleton declaration asked for here.' },
  ],
  A195: [
    { text: 'fun load(): String = launch(Dispatchers.IO) { readText() }', explanation: 'launch returns a Job, not a String result.' },
    { text: 'fun load(): String = async(Dispatchers.IO) { readText() }', explanation: 'async returns Deferred<String>; the caller must await it, and this expression does not return a String.' },
    { text: 'fun load(): String = withContext(Dispatchers.Main) { readText() }', explanation: 'This performs the I/O block on the main dispatcher, where blocking work can freeze the UI.' },
  ],
  A196: [
    { text: 'enum class Status { ACTIVE; static fun fromCode(code: Int): Status? = ACTIVE }', explanation: 'Kotlin has no Java-style static member syntax inside an enum; use a companion object.' },
    { text: 'enum class Status { ACTIVE; fun fromCode(code: Int): Status? = ACTIVE }', explanation: 'This is an instance method, so callers need an enum instance rather than a class-level lookup.' },
    { text: 'fun Status.fromCode(code: Int): Status? = Status.ACTIVE', explanation: 'A top-level extension is not a static method declared on the enum for Java callers.' },
  ],
};

const distractorStopWords = new Set([
  'about', 'after', 'against', 'all', 'and', 'android', 'app', 'application', 'are', 'can', 'class',
  'does', 'for', 'from', 'how', 'in', 'into', 'is', 'it', 'its', 'java', 'jetpack', 'kotlin', 'many',
  'me', 'of', 'on', 'or', 'should', 'the', 'their', 'this', 'to', 'use', 'used', 'using', 'what',
  'when', 'where', 'which', 'who', 'why', 'with', 'you',
]);

function getQuestionTokens(prompt: string): Set<string> {
  const camelCaseSeparated = prompt.replace(/([a-z0-9])([A-Z])/g, '$1 $2');
  return new Set(
    camelCaseSeparated.toLowerCase().match(/[a-z][a-z0-9]{2,}/g)?.filter((token) => !distractorStopWords.has(token)) ?? [],
  );
}

function selectDistractorQuestions(
  question: InterviewQuestion,
  topicQuestions: InterviewQuestion[],
): InterviewQuestion[] {
  const questionKey = question.prompt.toLowerCase().replace(/[^a-z0-9]+/g, '');
  const questionTokens = getQuestionTokens(`${question.prompt} ${answerForSource.get(question.id) ?? ''}`);
  const questionIndex = topicQuestions.findIndex((candidate) => candidate.id === question.id);
  return topicQuestions
    .filter((candidate) => candidate.id !== question.id)
    .filter((candidate) => candidate.prompt.toLowerCase().replace(/[^a-z0-9]+/g, '') !== questionKey)
    .map((candidate) => {
      const candidateTokens = getQuestionTokens(`${candidate.prompt} ${answerForSource.get(candidate.id) ?? ''}`);
      const sharedTokens = [...candidateTokens].filter((token) => questionTokens.has(token)).length;
      const unionSize = new Set([...questionTokens, ...candidateTokens]).size || 1;
      const candidateIndex = topicQuestions.findIndex((item) => item.id === candidate.id);
      return {
        candidate,
        sharedTokens,
        similarity: sharedTokens / unionSize,
        distance: Math.abs(candidateIndex - questionIndex),
      };
    })
    .sort((left, right) => right.sharedTokens - left.sharedTokens
      || right.similarity - left.similarity
      || left.distance - right.distance)
    .slice(0, 3)
    .map(({ candidate }) => candidate);
}

function createMcq(question: InterviewQuestion, topicQuestions: InterviewQuestion[]): AndroidTopicDrillMcq {
  const displayId = question.displayId ?? question.id;
  const correctText = conciseAnswer(answerForSource.get(question.id) ?? '');
  const stem = buildProfessionalStem(question);
  const answerStatus = question.hasAnswer
    ? question.answerMarkdown.trim() ? 'text' : 'image-only'
    : 'missing';
  const correctExplanation = displayId === 'A027'
    ? 'Android devices expose different sensor hardware. SensorManager lets an app query the sensors available on the current device.'
    : answerStatus === 'text'
      ? `This is the source-provided answer for ${displayId}: ${question.prompt}`
      : answerStatus === 'image-only'
        ? `This authored explanation makes the image-only source answer for ${displayId} readable in the drill.`
        : `This authored answer fills the source-answer gap for ${displayId}: ${question.prompt}`;
  if (displayId === 'A027') {
    return {
      stem,
      options: [
        {
          id: 'a',
          text: 'Every Android device exposes the same fixed number and set of sensors.',
          explanation: 'Sensor availability varies by device hardware; Android does not guarantee one universal sensor count.',
        },
        {
          id: 'b',
          text: 'Camera, microphone, and GPS are all returned as Sensor objects by SensorManager.',
          explanation: 'These hardware capabilities are not all entries in the Android sensor framework; SensorManager reports supported sensor types.',
        },
        {
          id: 'c',
          text: correctText,
          explanation: correctExplanation,
        },
        {
          id: 'd',
          text: 'Apps should infer available sensors from the Android version instead of querying the device.',
          explanation: 'The available sensor set is device-dependent; apps should query SensorManager rather than infer a fixed set from the OS version.',
        },
      ],
      correctOptionId: 'c',
    };
  }
  const distractors: Array<{ text: string; explanation: string }> = [];
  const authoredDistractors = authoredDistractorsByDisplayId[displayId];
  if (authoredDistractors) distractors.push(...authoredDistractors);
  const distractorQuestions = authoredDistractors
    ? []
    : selectDistractorQuestions(question, topicQuestions);
  for (const candidate of distractorQuestions) {
    const text = conciseAnswer(answerForSource.get(candidate.id) ?? '');
    if (!text || text === correctText || distractors.some((option) => option.text === text)) continue;
    distractors.push({
      text,
      explanation: `This describes "${candidate.prompt.replace(/[\s*✍️⭐@]+$/u, '').trim()}", not the concept being tested here.`,
    });
    if (distractors.length === 3) break;
  }

  function buildProfessionalStem(question: InterviewQuestion): string {
    const displayId = question.displayId ?? question.id;
    const prompt = question.prompt
      .replace(/^[\s*✍️⭐]+/u, '')
      .replace(/[✍️⭐]/gu, '')
      .replace(/[\s*@*]+$/, '')
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/\b(android)\b/gi, 'Android')
      .replace(/\b(kotlin)\b/gi, 'Kotlin')
      .replace(/\b(java)\b/gi, 'Java')
      .replace(/\b(compose)\b/gi, 'Compose')
      .replace(/\b(http)\b/gi, 'HTTP')
      .replace(/\b(https)\b/gi, 'HTTPS')
      .replace(/\b(sdk)\b/gi, 'SDK')
      .replace(/\b(ndk)\b/gi, 'NDK')
      .replace(/\b(adb)\b/gi, 'ADB')
      .replace(/\b(ddms)\b/gi, 'DDMS')
      .replace(/\b(mvvm|mvp|mvc|solid|api|ui)\b/gi, (term) => term.toUpperCase())
      .replace(/\b(viewgroup)\b/gi, 'ViewGroup')
      .replace(/\b(recyclerview)\b/gi, 'RecyclerView')
      .replace(/\b(workmanager)\b/gi, 'WorkManager')
      .replace(/\b(constraintlayout)\b/gi, 'ConstraintLayout')
      .replace(/\s+/g, ' ');
    const body = prompt.replace(/[?.!,:]+$/, '').trim();
    const lower = body.toLowerCase();

    const curated: Record<string, string> = {
      A001: 'According to the source material, which Android version is listed as the latest?',
      A002: 'Which layers form the Android platform architecture?',
      A003: 'Which stages are involved in building and packaging an Android app?',
      A004: 'Which layers and components are commonly used in modern Android app architecture?',
      A006: 'What does ART stand for, and what does it do on Android?',
      A007: 'What is ADB, and what can a developer use it to do?',
      A008: 'What was DDMS in legacy Android development tools?',
      A009: 'How do the Android SDK and NDK differ?',
      A010: 'What are the five SOLID principles, and how do they guide Android class design?',
      A012: 'Which callbacks make up the Activity lifecycle, and what does an Activity represent?',
      A013: 'What is an Android Fragment, and how does it relate to an Activity?',
      A014: 'Which four component types form the classic Android application component model?',
      A016: 'What lifecycle callbacks occur when a new full-screen Activity is opened?',
      A017: 'What lifecycle callbacks occur when Back closes the top Activity?',
      A019: 'What happens to an Activity when the user presses Home, and when they return?',
      A020: 'How does an Activity typically respond to an orientation configuration change?',
      A021: 'Which mechanisms can pass data from one Activity to another?',
      A022: 'How can two Fragments share data or return a result to one another?',
      A024: 'How can an ArrayList be passed safely to another Activity?',
      A026: 'Why is setContentView normally called from onCreate rather than onStart?',
      A023: 'Which API should one Fragment use to return a result to another Fragment?',
      A025: 'What does SavedStateHandle preserve, and how is that different from ViewModel retention?',
      A027: 'Does Android provide a fixed number of sensors? How should an app discover the sensors available on a device?',
      A028: 'What does GIS stand for, and what kind of data does it manage?',
      A029: 'How can an Android app discover available sensors and receive sensor readings?',
      A030: 'How does a deep link open a specific destination in an Android app?',
      A035: 'What happens to an object referenced only through a Java WeakReference?',
      A031: 'Which practices help an Android app use memory efficiently?',
      A034: 'Which lifecycle practices help prevent memory leaks in Android apps?',
      A036: 'What is an Android Service, and what kind of work is it designed to perform?',
      A037: 'Which types of Android Services are available, and what distinguishes them?',
      A038: 'How should a Service communicate state or results to an Android UI?',
      A041: 'What is a PendingIntent, and when does Android use one?',
      A042: 'Which APIs should an app use for persistent or user-visible background work on Android 11 and later?',
      A043: 'How was background work commonly handled on Android 10 and earlier, and what approach is preferred for persistent work?',
      A044: 'How do Serializable and Parcelable differ when passing objects between Android components?',
      A045: 'How does a NinePatch image differ from a regular PNG?',
      A046: 'How does RecyclerView differ from ListView?',
      A047: 'What problem does the ViewHolder pattern solve in a list adapter?',
      A048: 'What distinguishes a View from a ViewGroup in the Android UI hierarchy?',
      A049: 'Which practices improve RecyclerView scrolling and binding performance?',
      A050: 'What can an OkHttp Interceptor inspect or change in an HTTP call?',
      A051: 'How does HTTP caching reduce repeated network requests in an Android app?',
      A052: 'How does a ContentProvider expose structured data to other Android components or apps?',
      A053: 'How are responsibilities divided among Model, View, and ViewModel in MVVM?',
      A055: 'How does the Presenter role in MVP differ from the Controller role in MVC?',
      A064: 'In an MVVM task-list app, what responsibilities belong to the View, ViewModel, Repository, and Model?',
      A065: 'Which APIs can replace AsyncTask for background work in modern Android apps?',
      A066: 'How do Thread and Handler differ in Android?',
      A067: 'What does an Android Handler do, and how is it related to a Looper?',
      A068: 'How do View Binding and Data Binding differ?',
      A070: 'Which features does ConstraintLayout provide for positioning and sizing views?',
      A072: 'What is a Guideline in ConstraintLayout, and how can views use it?',
      A073: 'What is a Barrier in ConstraintLayout, and when is it useful?',
      A074: 'How does a ConstraintLayout chain distribute space among connected views?',
      A075: 'How do you specify a dimension ratio for a ConstraintLayout view?',
      A080: 'What does android:exported control for an Activity or Service?',
      A084: 'What does TLS certificate binding configure on a server, and how is it different from client-side pinning?',
      A085: 'What is certificate pinning, and what should an Android client validate?',
      A086: 'How does client-side certificate pinning differ from server-side TLS certificate binding?',
      A088: 'Which practices protect sensitive data stored and transmitted by an Android app?',
      A090: 'Which libraries are examples of Android Jetpack components?',
      A091: 'Which Jetpack libraries are commonly used to build Android apps?',
      A093: 'How can a screen observe a Worker’s progress or result without updating UI from the Worker?',
      A095: 'When is WorkManager a better fit than a coroutine for background work?',
      A098: 'Which constraints can WorkManager apply before starting a WorkRequest?',
      A101: 'How can an app observe WorkInfo and report progress from a Worker?',
      A104: 'When should an app use AlarmManager instead of WorkManager?',
      A107: 'Which Android scheduling APIs fit periodic notifications versus a notification at an exact clock time?',
      A108: 'How should an Android app provide translated strings for different locales?',
      A110: 'What are the main building blocks of the Jetpack Navigation component?',
      A114: 'What benefits does Android Jetpack provide to app development?',
      A120: 'Which classes make up the core Room database structure?',
      A122: 'Which APIs are provided by Jetpack Security Crypto for encrypted local data?',
      A123: 'Which principles guide UI development with Jetpack Compose?',
      A127: 'How does unidirectional data flow move state and events in a Compose UI?',
      A133: 'How does LaunchedEffect run work in relation to a composable’s lifecycle and keys?',
      A135: 'When should DisposableEffect be used, and when does its cleanup run?',
      A141: 'How does CompositionLocal provide values to composables in a subtree?',
      A142: 'How can an app navigate between screens built with Jetpack Compose?',
      A143: 'Which UI, state, and layout elements are commonly used in Jetpack Compose?',
      A151: 'Which building blocks are commonly used to construct a Jetpack Compose UI?',
      A153: 'How can a composable be measured to fit its content?',
      A154: 'How can a child composable be aligned within its parent?',
      A155: 'How do Row, Column, and Box arrange their child composables?',
      A156: 'How do Arrangement values control spacing and placement in Rows and Columns?',
      A158: 'What triggers recomposition, and what does recomposition update?',
      A161: 'How does Navigation Compose manage destinations and the back stack?',
      A166: 'How is UI state represented and observed in Jetpack Compose?',
      A164: 'How does LaunchedEffect respond to composition entry, exit, and key changes?',
      A167: 'What does remember retain, and how does rememberSaveable extend that behavior?',
      A173: 'Which APIs should be used for coroutine, cleanup, and post-composition side effects?',
      A174: 'What programming model does RxJava provide?',
      A175: 'How should an RxJava subscriber handle errors from an observable stream?',
      A176: 'How can a custom RxJava error handler map exceptions to user-facing errors?',
      A177: 'What is dependency injection, and why is it useful in Android apps?',
      A180: 'When should a Dagger dependency use constructor injection with @Inject?',
      A182: 'When should a Dagger module use @Provides?',
      A184: 'What does Hilt add to Dagger for Android dependency injection?',
      A185: 'Which annotation belongs on an Application subclass to initialize Hilt for the app?',
      A186: 'What does Firebase Crashlytics report for an Android app?',
      A187: 'What can Firebase Remote Config change without an app release?',
      A188: 'Which tools can measure Android app usage, attribution, crashes, and performance?',
      A190: 'Which Compose code retains a changing counter value across recompositions?',
      A191: 'Which Java singleton implementation safely publishes one shared instance across threads?',
      A189: 'Which sequence describes a robust login flow from the login screen to the Home screen?',
      A192: 'How do you start a background thread in Java, and what should Android code prefer for production work?',
      A193: 'How do Kotlin enums differ from sealed classes when modeling a fixed set of states?',
      A194: 'Which Kotlin declaration defines a named singleton that can be referenced directly as AppConfig?',
      A195: 'How should a suspend function return a String produced by I/O work on Dispatchers.IO?',
      A196: 'How can a Kotlin enum expose a companion-object function as a Java static method?',
    };
    if (curated[displayId]) return curated[displayId];

    const differenceBetween = body.match(/^difference(?:s)? between (.+?) and (.+?)(?:\?\s*which is the best.*)?$/i)
      ?? body.match(/^what is the difference between (.+?) and (.+?)(?:\?\s*which is the best.*)?$/i);
    const versus = body.match(/^(?:difference\s+)?(.+?)\s+(?:vs\.?|versus)\s+(.+)$/i);
    const comparison = differenceBetween ?? versus;
    if (comparison) {
      return `How does ${capitalize(comparison[1].trim())} differ from ${capitalize(comparison[2].trim())}?`;
    }
    if (/^what is (.+?)\?\s*why do we need it/i.test(prompt)) {
      const concept = prompt.match(/^what is (.+?)\?/i)?.[1];
      if (concept) return `What is ${concept}, and why is it useful in Android development?`;
    }
    if (/^how many sensors\b/i.test(prompt)) {
      return 'Does Android provide a fixed number of sensors? How should an app discover the sensors available on a device?';
    }
    if (/^how many (.+)$/i.test(body)) {
      return `How many ${body.replace(/^how many\s+/i, '')} are available, and what determines their availability?`;
    }
    if (/^how (.+) will work in android$/i.test(body)) {
      return `How does ${body.replace(/^how\s+/i, '').replace(/\s+will work in android$/i, '')} work in Android?`;
    }
    if (/^how\s+(?!does\b|do\b|is\b|are\b|many\b)(.+?) works? in (.+)$/i.test(body)) {
      const [, subject, context] = body.match(/^how (.+?) works? in (.+)$/i) ?? [];
      if (subject && context) return `How does ${subject} work in ${context}?`;
    }
    if (/^how can you (.+)$/i.test(body)) {
      return `How can an Android app ${body.replace(/^how can you\s+/i, '')}?`;
    }
    if (/^how can (.+)$/i.test(body)) {
      const action = body.replace(/^how can\s+/i, '').replace(/^(?:we|I)\s+/i, '');
      return `How can an Android app ${action}?`;
    }
    if (/^how do you (.+)$/i.test(body)) {
      return `How should an Android developer ${body.replace(/^how do you\s+/i, '')}?`;
    }
    if (/^how do (?:we|developers|an? Android app) (.+)$/i.test(body)) {
      return `How should an Android app ${body.replace(/^how do (?:we|developers|an? Android app)\s+/i, '')}?`;
    }
    if (/^how to (.+)$/i.test(body)) {
      return `How should an Android app ${body.replace(/^how to\s+/i, '')}?`;
    }
    if (/^(?:what|when|where|why|which|who|is|are|can|should|how)\b/i.test(body)
      || /^how (?:does|will|should|can|do|is|are|when|where|why|which|who)\b/i.test(body)
      || /^what (?:happens|if|when|should|can|do)\b/i.test(body)) {
      return `${capitalize(body)}?`;
    }
    if (/^what is (.+)$/i.test(body)) {
      const concept = body.replace(/^what is\s+/i, '');
      return `What is ${concept}, and what role does it play in Android development?`;
    }
    if (/^what does (.+?) mean$/i.test(body)) {
      return `What does ${body.replace(/^what does\s+/i, '').replace(/\s+mean$/i, '')} mean in Android development?`;
    }
    if (/^what are (.+)$/i.test(body)) {
      return `Which option correctly describes ${body.replace(/^what are\s+/i, '')}?`;
    }
    if (/^tell all (?:the )?(.+)$/i.test(body)) {
      return `Which option lists the core ${body.replace(/^tell all (?:the )?/i, '')}?`;
    }
    if (/^tell me about (.+)$/i.test(body)) {
      return `Which statement best explains ${body.replace(/^tell me about\s+/i, '')} and its role in Android development?`;
    }
    if (/^explain (.+)$/i.test(body)) {
      return `Which explanation best describes ${body.replace(/^explain\s+/i, '')}?`;
    }
    if (/^why use (.+)$/i.test(body)) {
      return `Why should Android developers use ${body.replace(/^why use\s+/i, '')}?`;
    }
    if (/^steps to (.+)$/i.test(body)) {
      return `Which sequence correctly describes how to ${body.replace(/^steps to\s+/i, '')}?`;
    }
    if (/^(write|create|implement|code)\b/i.test(body)) {
      return `Which implementation correctly addresses this Android coding task: ${body}?`;
    }
    if (/^types of (.+)$/i.test(body)) {
      return `Which types of ${body.replace(/^types of\s+/i, '')} are available in Android?`;
    }
    if (/^features of (.+)$/i.test(body)) {
      return `Which features does ${body.replace(/^features of\s+/i, '')} provide?`;
    }
    if (/^advantages of (.+)$/i.test(body)) {
      return `What are the main advantages of ${body.replace(/^advantages of\s+/i, '')}?`;
    }
    if (/^disadvantages of (.+)$/i.test(body)) {
      return `What are the main limitations of ${body.replace(/^disadvantages of\s+/i, '')}?`;
    }
    if (/^(?:primary components|major parts|components) of (.+)$/i.test(body)) {
      return `Which components make up ${body.replace(/^(?:primary components|major parts|components) of\s+/i, '')}?`;
    }
    if (/^principles of (.+)$/i.test(body)) {
      return `Which principles guide ${body.replace(/^principles of\s+/i, '')}?`;
    }
    if (/^alternatives for (.+)$/i.test(body)) {
      return `Which alternatives can replace ${body.replace(/^alternatives for\s+/i, '')}?`;
    }
    if (/^used analytical tools\??$/i.test(body)) {
      return 'Which tools are commonly used to measure app analytics, attribution, crashes, and performance?';
    }
    return `What is ${capitalize(body)}?`;
  }

  function capitalize(value: string): string {
    return value.charAt(0).toUpperCase() + value.slice(1);
  }
  if (distractors.length !== 3) {
    throw new Error(`Android topic drill question ${displayId} needs three relevant distractors.`);
  }

  const choices = [
    { text: correctText, explanation: correctExplanation },
    ...distractors,
  ];
  const correctIndex = (Number.parseInt(displayId.replace(/\D/g, ''), 10) || 1) % choices.length;
  const rotated = [...choices];
  const [correct] = rotated.splice(0, 1);
  rotated.splice(correctIndex, 0, correct);
  const ids = ['a', 'b', 'c', 'd'] as const;
  const options = rotated.map((choice, index) => ({ id: ids[index], ...choice })) as AndroidTopicDrillMcq['options'];
  return {
    stem,
    options,
    correctOptionId: ids[correctIndex],
  };
}

export const androidTopicDrillMappings: AndroidTopicDrillMapping[] = ANDROID_TOPIC_DRILL_TOPICS.flatMap((topic) => {
  const topicQuestions = androidQuestions.filter((question) => question.topicPath === topic.title);
  return topicQuestions.map((sourceQuestion) => {
    const sourceDisplayId = sourceQuestion.displayId ?? sourceQuestion.id;
    return {
      sourceQuestion,
      sourceQuestionId: sourceQuestion.id,
      sourceDisplayId,
      sourceAnswerStatus: sourceQuestion.hasAnswer
        ? sourceQuestion.answerMarkdown.trim() ? 'text' : 'image-only'
        : 'missing',
      drillQuestionId: `android-topic-drill:${sourceQuestion.id}`,
      topicId: topic.id,
      topicTitle: topic.title,
      mcq: createMcq(sourceQuestion, topicQuestions),
    };
  });
});

if (androidTopicDrillMappings.length !== androidQuestions.length
  || new Set(androidTopicDrillMappings.map((mapping) => mapping.sourceQuestionId)).size !== androidQuestions.length) {
  throw new Error('Android topic drill must map every Android source question exactly once.');
}

export function buildAndroidTopicDrillPrompts(
  topicIds: readonly string[] = ANDROID_TOPIC_DRILL_TOPICS.map(({ id }) => id),
): MobileInterviewPrompt[] {
  const selectedTopicIds = new Set(topicIds);
  return androidTopicDrillMappings
    .filter((mapping) => selectedTopicIds.has(mapping.topicId))
    .map((mapping) => ({
      id: mapping.drillQuestionId,
      checklistId: `android-topic-drill:${mapping.topicId}`,
      checklistTitle: ANDROID_TOPIC_DRILL_TITLE,
      sectionId: `android-topic-drill:${mapping.topicId}`,
      sectionTitle: mapping.topicTitle,
      text: mapping.mcq.stem,
      referenceItems: [],
      answered: false,
      skipped: false,
      important: false,
      referenceRevealed: false,
      note: '',
      kind: 'mcq',
      options: mapping.mcq.options,
      correctOptionId: mapping.mcq.correctOptionId,
    }));
}

export function migrateAndroidTopicDrillSession(session: MobileInterviewSession): MobileInterviewSession {
  if (session.mode !== 'android-topic-drill') return session;

  const currentPrompts = new Map(buildAndroidTopicDrillPrompts().map((prompt) => [prompt.id, prompt]));
  let hasOutdatedContent = false;
  const prompts = session.prompts.map((savedPrompt) => {
    const currentPrompt = currentPrompts.get(savedPrompt.id);
    if (!currentPrompt) {
      throw new Error(`Saved Android topic drill prompt ${savedPrompt.id} has no current MCQ mapping.`);
    }

    const optionsChanged = JSON.stringify(savedPrompt.options) !== JSON.stringify(currentPrompt.options);
    if (savedPrompt.text !== currentPrompt.text
      || savedPrompt.correctOptionId !== currentPrompt.correctOptionId
      || optionsChanged) {
      hasOutdatedContent = true;
    }

    return {
      ...currentPrompt,
      ...savedPrompt,
      text: currentPrompt.text,
      options: currentPrompt.options,
      correctOptionId: currentPrompt.correctOptionId,
      explanation: currentPrompt.explanation,
      timeLimitSeconds: savedPrompt.timeLimitSeconds,
      remainingSeconds: savedPrompt.remainingSeconds,
      timeExpired: savedPrompt.timeExpired,
      ...(optionsChanged
        ? {
            answered: false,
            skipped: false,
            selectedOptionId: undefined,
            answerResult: undefined,
            answerText: undefined,
          }
        : {}),
    };
  });
  if (!hasOutdatedContent) return session;

  return {
    ...session,
    status: session.status === 'running' ? 'paused' : session.status,
    endsAt: null,
    prompts,
  };
}

function slugify(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
