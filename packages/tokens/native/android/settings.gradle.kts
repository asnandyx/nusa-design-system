// Compiles the generated Jetpack Compose token objects against the real Compose UI libraries,
// so a broken name or type fails here instead of in a product's Android build.
pluginManagement {
    repositories {
        gradlePluginPortal()
        mavenCentral()
    }
}

dependencyResolutionManagement {
    repositories {
        // Compose depends on androidx libraries, which only Google's Maven repository hosts.
        google()
        mavenCentral()
    }
}

rootProject.name = "nusa-tokens-android-check"
