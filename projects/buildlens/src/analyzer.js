export const rules = [
  {
    id: "jvm-target-mismatch", severity: "error", title: "Java ve Kotlin JVM hedefleri uyuşmuyor",
    patterns: [/inconsistent jvm-target compatibility/i, /target compatibility.*different/i],
    explain: "Java derleyicisi ile Kotlin derleyicisi farklı JVM bytecode sürümleri üretiyor.",
    fix: "Java ve Kotlin hedeflerini aynı sürüme sabitleyin. Android modülünüzde Java sourceCompatibility/targetCompatibility ve Kotlin jvmTarget değerlerini eşitleyin.",
    example: "android {\n  compileOptions {\n    sourceCompatibility JavaVersion.VERSION_17\n    targetCompatibility JavaVersion.VERSION_17\n  }\n}\nkotlin { compilerOptions { jvmTarget = JvmTarget.JVM_17 } }"
  },
  {
    id: "sdk-missing", severity: "error", title: "Android SDK bulunamadı",
    patterns: [/sdk location not found/i, /failed to find target with hash string/i, /android sdk.*not found/i],
    explain: "Gradle, Android SDK konumunu veya istenen platform paketini bulamıyor.",
    fix: "local.properties içindeki sdk.dir yolunu doğrulayın. Android SDK Manager üzerinden compileSdk sürümünü kurun.",
    example: "sdk.dir=/path/to/Android/Sdk"
  },
  {
    id: "manifest-merge", severity: "error", title: "Manifest birleştirme hatası",
    patterns: [/manifest merger failed/i, /manifest merger.*failed/i],
    explain: "Uygulama manifesti ile bağımlılık manifestleri arasında çakışma var.",
    fix: "Build çıktısındaki ilk Merging Errors bölümünü inceleyin. Çakışan attribute için doğru tools:replace veya tools:node kuralını yalnızca gerekiyorsa ekleyin.",
    example: '<application ... tools:replace="android:label" />'
  },
  {
    id: "dependency", severity: "error", title: "Bağımlılık çözümlenemedi",
    patterns: [/could not resolve all files/i, /could not find .* required by/i, /could not resolve .*classpath/i],
    explain: "Gradle gerekli kütüphaneyi depolardan indiremedi veya sürüm bulunamadı.",
    fix: "repositories bloklarında google() ve mavenCentral() bulunduğunu kontrol edin. Bağımlılık koordinatını ve ağ erişimini doğrulayın.",
    example: "repositories {\n  google()\n  mavenCentral()\n}"
  },
  {
    id: "duplicate-class", severity: "error", title: "Tekrarlanan sınıf",
    patterns: [/duplicate class .* found in modules/i, /program type already present/i],
    explain: "Aynı sınıf birden fazla bağımlılık tarafından projeye eklenmiş.",
    fix: "Çakışan bağımlılıkları dependencyInsight ile bulun. Gereksiz veya eski transitive bağımlılığı exclude edin.",
    example: "./gradlew app:dependencyInsight --dependency <name> --configuration debugRuntimeClasspath"
  },
  {
    id: "kotlin-metadata", severity: "error", title: "Kotlin metadata sürüm uyumsuzluğu",
    patterns: [/binary version of its metadata is .* expected version/i, /metadata.*version.*incompatible/i],
    explain: "Projede kullanılan Kotlin derleyicisi, bir kütüphanenin metadata sürümünü okuyamıyor.",
    fix: "Kotlin Gradle Plugin sürümünü bağımlılığın gerektirdiği uyumlu sürüme yükseltin veya kütüphanenin uyumlu sürümünü kullanın.",
    example: "plugins { id(\"org.jetbrains.kotlin.android\") version \"<compatible-version>\" }"
  },
  {
    id: "daemon-memory", severity: "error", title: "Gradle daemon bellek yetersizliği",
    patterns: [/java heap space/i, /outofmemoryerror/i, /daemon.*disappeared unexpectedly/i],
    explain: "Gradle daemon bellek sınırına ulaştı veya beklenmedik biçimde kapandı.",
    fix: "Gradle bellek ayarını cihaz kapasitesine göre düzenleyin. Aynı anda çalışan derleme süreçlerini kapatın.",
    example: "org.gradle.jvmargs=-Xmx2g -Dfile.encoding=UTF-8"
  },
  {
    id: "namespace", severity: "error", title: "Android namespace eksik",
    patterns: [/namespace not specified/i, /please specify a namespace/i],
    explain: "Android Gradle Plugin modül için namespace tanımlı olmasını bekliyor.",
    fix: "Modülün build.gradle dosyasındaki android bloğuna uygulamanıza ait namespace değerini ekleyin.",
    example: "android { namespace = \"com.example.app\" }"
  },
  {
    id: "resource-link", severity: "error", title: "Android kaynak bağlama hatası",
    patterns: [/aapt: error/i, /android resource linking failed/i, /error: resource .* not found/i],
    explain: "XML kaynaklarında bulunamayan bir resource veya geçersiz kaynak referansı var.",
    fix: "Hata satırındaki resource adını ve XML dosyasını kontrol edin. Kaynak dosya adı küçük harf ve alt çizgi kurallarına uymalıdır.",
    example: "res/drawable/ic_example.xml"
  },
  {
    id: "compile-sdk", severity: "warning", title: "compileSdk sürüm uyarısı",
    patterns: [/this project will only understand sdk versions up to/i, /compile sdk .* is newer than/i],
    explain: "Android Gradle Plugin sürümü, kullanılan compileSdk sürümünden eski olabilir.",
    fix: "Android Gradle Plugin sürümünü güncelleyin veya desteklenen compileSdk sürümünü kullanın. Uyarıyı körlemesine bastırmayın.",
    example: "plugins { id(\"com.android.application\") version \"<supported-version>\" }"
  },
  {
    id: "permission", severity: "warning", title: "Çalışma zamanı izni kontrolü",
    patterns: [/permission.*denied/i, /securityexception.*permission/i, /requires .* permission/i],
    explain: "Uygulama, kullanıcıdan alınmamış veya manifestte tanımlanmamış bir izni kullanıyor olabilir.",
    fix: "İzni manifestte tanımlayın ve Android sürümüne göre çalışma zamanında istemeden önce kontrol edin.",
    example: "ContextCompat.checkSelfPermission(context, Manifest.permission.CAMERA)"
  },
  {
    id: "generic-build", severity: "info", title: "Genel Gradle derleme hatası",
    patterns: [/execution failed for task/i, /build failed/i, /compilation error/i],
    explain: "Derleme başarısız oldu ancak bilinen bir hata imzası tek başına yeterli değil.",
    fix: "Çıktıdaki ilk gerçek hata satırını bulun. En alttaki BUILD FAILED satırı çoğu zaman yalnızca sonucu bildirir.",
    example: "./gradlew assembleDebug --stacktrace"
  }
];

export function analyzeLog(log) {
  const source = String(log ?? "");
  const found = rules.filter(rule => rule.patterns.some(pattern => pattern.test(source)));
  const unique = [...new Map(found.map(item => [item.id, item])).values()];
  const errors = unique.filter(item => item.severity === "error").length;
  const warnings = unique.filter(item => item.severity === "warning").length;
  return {
    results: unique,
    summary: { errors, warnings, info: unique.length - errors - warnings },
    empty: source.trim().length === 0
  };
}
