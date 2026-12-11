plugins {
    kotlin("jvm") version "2.4.21"
}

// The JVM (desktop) build of Compose UI ships the same androidx.compose.ui packages as Android,
// so the token objects compile against the same API without an Android SDK.
val composeVersion = "1.12.2"

dependencies {
    compileOnly("org.jetbrains.compose.ui:ui-graphics-desktop:$composeVersion")
    compileOnly("org.jetbrains.compose.ui:ui-unit-desktop:$composeVersion")
    compileOnly("org.jetbrains.compose.ui:ui-text-desktop:$composeVersion")
}

sourceSets {
    main {
        kotlin.srcDir("../../dist/android/compose")
    }
}

kotlin {
    compilerOptions {
        allWarningsAsErrors.set(true)
    }
}
