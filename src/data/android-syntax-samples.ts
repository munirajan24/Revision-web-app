import type { MobileBankQuestion } from './mobile-interview-bank';

interface AndroidSyntaxSample {
  id: string;
  importance: 1 | 2 | 3;
  sectionTitle: string;
  title: string;
  prompt: string;
  code: string;
  keyParts: string[];
  memoryTip: string;
  options: [{ id: 'a'; text: string }, { id: 'b'; text: string }, { id: 'c'; text: string }, { id: 'd'; text: string }];
  correctOptionId: 'a' | 'b' | 'c' | 'd';
}

const samples: AndroidSyntaxSample[] = [
  {
    id: 'activity-view-binding',
    importance: 3,
    sectionTitle: 'Activity and navigation',
    title: 'Activity with ViewBinding',
    prompt: 'Which sequence initializes ViewBinding and attaches its root in onCreate?',
    code: `class MainActivity : AppCompatActivity() {
    private lateinit var binding: ActivityMainBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)
    }
}`,
    keyParts: ['AppCompatActivity', 'ActivityMainBinding', 'onCreate', 'layoutInflater', 'setContentView'],
    memoryTip: 'Inflate the binding in onCreate, then set its root as the content view.',
    options: [
      { id: 'a', text: 'Inflate with layoutInflater, then setContentView(binding.root).' },
      { id: 'b', text: 'Pass binding to setContentView before inflating it.' },
      { id: 'c', text: 'Inflate with savedInstanceState, then show the binding object.' },
      { id: 'd', text: 'Set the XML layout, then use binding.root without creating binding.' },
    ],
    correctOptionId: 'a',
  },
  {
    id: 'activity-intent-extras',
    importance: 2,
    sectionTitle: 'Activity and navigation',
    title: 'Intent with extras',
    prompt: 'Which order passes item_id before opening DetailActivity?',
    code: `val intent = Intent(this, DetailActivity::class.java)
intent.putExtra("item_id", itemId)
startActivity(intent)

// In DetailActivity:
val itemId = intent.getStringExtra("item_id")`,
    keyParts: ['Intent(this, DetailActivity::class.java)', 'putExtra', 'startActivity', 'getStringExtra'],
    memoryTip: 'Put extras on the Intent before starting the destination Activity.',
    options: [
      { id: 'a', text: 'Add the extra, start the Activity, then read it with getStringExtra.' },
      { id: 'b', text: 'Start the Activity first, then add item_id to the Intent.' },
      { id: 'c', text: 'Use getStringExtra to pass the value and putExtra to read it.' },
      { id: 'd', text: 'Store item_id on the DetailActivity class instead of the Intent.' },
    ],
    correctOptionId: 'a',
  },
  {
    id: 'recycler-view-adapter',
    importance: 3,
    sectionTitle: 'Views and lists',
    title: 'RecyclerView adapter',
    prompt: 'Which set of adapter methods and setup displays names in a RecyclerView?',
    code: `class NameAdapter(private val names: List<String>) :
    RecyclerView.Adapter<NameAdapter.NameViewHolder>() {
    class NameViewHolder(val binding: ItemNameBinding) :
        RecyclerView.ViewHolder(binding.root)

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int) =
        NameViewHolder(ItemNameBinding.inflate(LayoutInflater.from(parent.context), parent, false))

    override fun onBindViewHolder(holder: NameViewHolder, position: Int) {
        holder.binding.name.text = names[position]
    }

    override fun getItemCount() = names.size
}

recyclerView.layoutManager = LinearLayoutManager(this)
recyclerView.adapter = NameAdapter(names)`,
    keyParts: ['RecyclerView.Adapter', 'onCreateViewHolder', 'onBindViewHolder', 'getItemCount', 'layoutManager', 'recyclerView.adapter'],
    memoryTip: 'Create holder, bind data by position, report count, then set layout manager and adapter.',
    options: [
      { id: 'a', text: 'Create and bind holders, return names.size, set layoutManager and adapter.' },
      { id: 'b', text: 'Implement onBindViewHolder only; RecyclerView creates every row.' },
      { id: 'c', text: 'Set an adapter but omit the RecyclerView LayoutManager.' },
      { id: 'd', text: 'Return names.size from onBindViewHolder and omit getItemCount.' },
    ],
    correctOptionId: 'a',
  },
  {
    id: 'view-model-state-flow',
    importance: 3,
    sectionTitle: 'Architecture and async',
    title: 'ViewModel with StateFlow',
    prompt: 'Which pattern exposes read-only state and updates it in a ViewModel coroutine?',
    code: `class NamesViewModel : ViewModel() {
    private val _names = MutableStateFlow<List<String>>(emptyList())
    val names: StateFlow<List<String>> = _names.asStateFlow()

    fun addName(name: String) {
        viewModelScope.launch {
            _names.update { current -> current + name }
        }
    }
}`,
    keyParts: ['ViewModel', 'MutableStateFlow', 'StateFlow', 'asStateFlow', 'viewModelScope.launch', '_names.update'],
    memoryTip: 'Keep the mutable flow private and expose a read-only StateFlow.',
    options: [
      { id: 'a', text: 'Keep MutableStateFlow private, expose StateFlow, update in viewModelScope.' },
      { id: 'b', text: 'Expose MutableStateFlow publicly and update it from GlobalScope.' },
      { id: 'c', text: 'Use StateFlow as the mutable field and assign values directly.' },
      { id: 'd', text: 'Update the flow in a ViewModel constructor without a coroutine scope.' },
    ],
    correctOptionId: 'a',
  },
  {
    id: 'fragment-transaction',
    importance: 1,
    sectionTitle: 'Architecture and async',
    title: 'Fragment transaction',
    prompt: 'Which Fragment KTX transaction replaces the container and adds it to the back stack?',
    code: `supportFragmentManager.commit {
    replace<DetailFragment>(R.id.fragment_container)
    setReorderingAllowed(true)
    addToBackStack(null)
}`,
    keyParts: ['supportFragmentManager.commit', 'replace<DetailFragment>', 'setReorderingAllowed', 'addToBackStack'],
    memoryTip: 'A transaction groups the replacement and optional back-stack behavior into one commit.',
    options: [
      { id: 'a', text: 'commit { replace(...); setReorderingAllowed(true); addToBackStack(null) }' },
      { id: 'b', text: 'Call addToBackStack directly on supportFragmentManager.' },
      { id: 'c', text: 'Show DetailFragment without replacing the container or committing.' },
      { id: 'd', text: 'Call commit before adding the replace and back-stack operations.' },
    ],
    correctOptionId: 'a',
  },
  {
    id: 'retrofit-interface',
    importance: 2,
    sectionTitle: 'Data and networking',
    title: 'Retrofit service',
    prompt: 'Which Retrofit declaration maps GET /users/{id} to a suspending function?',
    code: `interface UserService {
    @GET("users/{id}")
    suspend fun getUser(@Path("id") id: Int): User
}`,
    keyParts: ['interface UserService', '@GET', '@Path', 'suspend fun getUser'],
    memoryTip: 'Put the endpoint on the function and bind each path placeholder with @Path.',
    options: [
      { id: 'a', text: '@GET path plus suspend fun and @Path("id") on the parameter.' },
      { id: 'b', text: '@GET path plus @Query("id") for the {id} URL segment.' },
      { id: 'c', text: '@Path("id") on the parameter with no @GET endpoint.' },
      { id: 'd', text: '@GET path on an ordinary non-suspending function.' },
    ],
    correctOptionId: 'a',
  },
  {
    id: 'room-entity-dao',
    importance: 2,
    sectionTitle: 'Data and networking',
    title: 'Room entity and DAO',
    prompt: 'Which annotation pairing marks a Room table and its data-access interface?',
    code: `@Entity
data class Note(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val text: String,
)

@Dao
interface NoteDao {
    @Query("SELECT * FROM Note")
    fun getAll(): Flow<List<Note>>

    @Insert
    suspend fun insert(note: Note)
}`,
    keyParts: ['@Entity', '@PrimaryKey', '@Dao', '@Query', 'Flow<List<Note>>', '@Insert'],
    memoryTip: 'Room separates the table model (@Entity) from database operations (@Dao).',
    options: [
      { id: 'a', text: '@Entity on Note and @Dao on NoteDao.' },
      { id: 'b', text: '@Dao on Note and @Entity on NoteDao.' },
      { id: 'c', text: '@Query on Note and @Insert on NoteDao.' },
      { id: 'd', text: '@Database on both Note and NoteDao.' },
    ],
    correctOptionId: 'a',
  },
  {
    id: 'data-store',
    importance: 2,
    sectionTitle: 'Data and networking',
    title: 'Preferences DataStore',
    prompt: 'Which DataStore call persists an updated Boolean preference?',
    code: `val Context.dataStore by preferencesDataStore(name = "settings")
val darkModeKey = booleanPreferencesKey("dark_mode")

val darkModeFlow = context.dataStore.data.map { preferences ->
    preferences[darkModeKey] ?: false
}

suspend fun setDarkMode(enabled: Boolean) {
    context.dataStore.edit { preferences ->
        preferences[darkModeKey] = enabled
    }
}`,
    keyParts: ['preferencesDataStore', 'booleanPreferencesKey', 'data.map', 'darkModeKey', 'dataStore.edit'],
    memoryTip: 'DataStore exposes preferences as a Flow and writes changes through edit.',
    options: [
      { id: 'a', text: 'dataStore.edit { preferences[key] = value }' },
      { id: 'b', text: 'dataStore.data { preferences[key] = value }' },
      { id: 'c', text: 'preferencesDataStore(name) { key = value }' },
      { id: 'd', text: 'booleanPreferencesKey(key) = value' },
    ],
    correctOptionId: 'a',
  },
  {
    id: 'compose-button-state',
    importance: 2,
    sectionTitle: 'Jetpack Compose',
    title: 'Compose state and Button',
    prompt: 'Which Compose pattern preserves a counter across recompositions and updates it on click?',
    code: `@Composable
fun Counter() {
    var count by remember { mutableIntStateOf(0) }
    Column {
        Text("Count: $count")
        Button(onClick = { count++ }) {
            Text("Add")
        }
    }
}`,
    keyParts: ['@Composable', 'remember', 'mutableIntStateOf', 'Text(', 'Button(onClick'],
    memoryTip: 'Remember UI state, then update it in the event callback.',
    options: [
      { id: 'a', text: 'remember { mutableIntStateOf(0) } and increment inside Button.onClick.' },
      { id: 'b', text: 'Declare var count = 0 inside Counter and increment it on click.' },
      { id: 'c', text: 'Create mutableIntStateOf(0) without remember on each composition.' },
      { id: 'd', text: 'Increment count while composing Text and let Button only display it.' },
    ],
    correctOptionId: 'a',
  },
  {
    id: 'compose-lazy-column',
    importance: 2,
    sectionTitle: 'Jetpack Compose',
    title: 'Compose LazyColumn',
    prompt: 'Which LazyColumn builder renders each name as a Text item?',
    code: `LazyColumn {
    items(names) { name ->
        Text(text = name)
    }
}`,
    keyParts: ['LazyColumn', 'items(names)', 'Text(text = name)'],
    memoryTip: 'LazyColumn composes visible items on demand; use items(list) for a collection.',
    options: [
      { id: 'a', text: 'LazyColumn { items(names) { name -> Text(text = name) } }' },
      { id: 'b', text: 'Column { names.forEach { Text(it) } }' },
      { id: 'c', text: 'LazyColumn { item(names) { Text(it) } }' },
      { id: 'd', text: 'items(names) { Text(it) } outside a LazyColumn.' },
    ],
    correctOptionId: 'a',
  },
  {
    id: 'permission-request',
    importance: 1,
    sectionTitle: 'Platform services',
    title: 'Compose permission request',
    prompt: 'Which Compose API requests CAMERA permission from a button click?',
    code: `val permissionLauncher = rememberLauncherForActivityResult(
    ActivityResultContracts.RequestPermission(),
) { isGranted ->
    if (isGranted) {
        // Continue with the protected action.
    }
}

Button(onClick = { permissionLauncher.launch(Manifest.permission.CAMERA) }) {
    Text("Request camera")
}`,
    keyParts: ['rememberLauncherForActivityResult', 'RequestPermission()', 'isGranted', 'permissionLauncher.launch'],
    memoryTip: 'Register the launcher once in composition and call launch from a user action.',
    options: [
      { id: 'a', text: 'Register RequestPermission with rememberLauncherForActivityResult; launch on click.' },
      { id: 'b', text: 'Use RequestMultiplePermissions while passing a single permission String.' },
      { id: 'c', text: 'Use the OpenDocument contract to request CAMERA permission.' },
      { id: 'd', text: 'Call launch before registering the activity-result launcher.' },
    ],
    correctOptionId: 'a',
  },
  {
    id: 'work-manager',
    importance: 1,
    sectionTitle: 'Platform services',
    title: 'WorkManager request',
    prompt: 'Which sequence enqueues a one-time worker that requires network connectivity?',
    code: `val request = OneTimeWorkRequestBuilder<SyncWorker>()
    .setConstraints(
        Constraints.Builder()
            .setRequiredNetworkType(NetworkType.CONNECTED)
            .build(),
    )
    .build()

WorkManager.getInstance(context).enqueue(request)`,
    keyParts: ['OneTimeWorkRequestBuilder<SyncWorker>', 'Constraints.Builder', 'NetworkType.CONNECTED', 'WorkManager.getInstance', '.enqueue(request)'],
    memoryTip: 'Build the constrained request first, then enqueue it with WorkManager.',
    options: [
      { id: 'a', text: 'Set CONNECTED constraint, build the request, then enqueue it.' },
      { id: 'b', text: 'Enqueue the builder first, then apply constraints afterward.' },
      { id: 'c', text: 'Set NOT_REQUIRED to make network connectivity mandatory.' },
      { id: 'd', text: 'Build Constraints but never attach them to the work request.' },
    ],
    correctOptionId: 'a',
  },
];

export function getAndroidSyntaxSampleBank(): MobileBankQuestion[] {
  return samples.map((sample) => ({
    id: `android-syntax:${sample.id}`,
    setId: 'syntax-android-samples',
    setTitle: 'Android Code Samples',
    sectionId: `android-syntax:${sample.sectionTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    sectionTitle: sample.sectionTitle,
    source: 'Complete Revision',
    text: `${sample.title}: ${sample.prompt}`,
    answer: [
      sample.title,
      sample.code,
      `Key parts: ${sample.keyParts.join(', ')}`,
      `Remember: ${sample.memoryTip}`,
    ].join('\n\n'),
    kind: 'mcq',
    options: sample.options,
    correctOptionId: sample.correctOptionId,
    syntaxPractice: {
      type: 'android-code',
      language: 'kotlin',
      conceptId: `android:${sample.id}`,
      topicId: 'android',
      importance: sample.importance,
      conceptTitle: sample.title,
      example: sample.code,
      memoryTip: sample.memoryTip,
      keyParts: sample.keyParts,
    },
  }));
}
