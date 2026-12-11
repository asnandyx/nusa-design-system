// A minimal stand-in for the part of SwiftUI that the generated tokens use, so the token files
// can be type-checked on Linux, where SwiftUI does not exist. The initializer mirrors SwiftUI's
// Color(_:red:green:blue:opacity:). On macOS, check.sh uses the real SDK instead.
@_exported import Foundation

public struct Color: Sendable {
    public enum RGBColorSpace: Sendable {
        case sRGB
        case sRGBLinear
        case displayP3
    }

    public init(
        _ colorSpace: RGBColorSpace = .sRGB,
        red: Double,
        green: Double,
        blue: Double,
        opacity: Double = 1
    ) {}
}
