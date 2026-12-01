// swift-tools-version: 5.9
import PackageDescription

let package = Package(
    name: "MqttPlugin",
    platforms: [.iOS(.v16)],
    products: [
        .library(
            name: "MqttPlugin",
            targets: ["MqttPlugin"]),
        .library(
            name: "CapgoCapacitorMqtt",
            targets: ["MqttPlugin"])
    ],
    dependencies: [
        .package(url: "https://github.com/ionic-team/capacitor.git", from: "9.0.0"),
        .package(url: "https://github.com/emqx/CocoaMQTT.git", "2.2.3"..<"2.3.0")
    ],
    targets: [
        .target(
            name: "MqttPlugin",
            dependencies: [
                .product(name: "Capacitor", package: "capacitor"),
                .product(name: "CocoaMQTT", package: "CocoaMQTT")
            ],
            path: "ios/Sources/MqttPlugin"),
        .testTarget(
            name: "MqttPluginTests",
            dependencies: ["MqttPlugin"],
            path: "ios/Tests/MqttPluginTests")
    ]
)
