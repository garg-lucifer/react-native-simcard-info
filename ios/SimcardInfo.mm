#import "SimcardInfo.h"

@implementation SimcardInfo
RCT_EXPORT_MODULE()

// SIM card metadata APIs are Android-only due to Apple CoreTelephony privacy
// restrictions (CTCarrier deprecated in iOS 16 / neutralized in iOS 16.4+).
// These safe no-op implementations allow cross-platform React Native apps
// to compile and run on iOS without crashing.

- (NSArray<NSNumber *> *)getSubscriptionIds {
    return @[];
}

- (NSNumber *)getSubscriptionId:(double)simSlotIndex {
    return @(-1);
}

- (NSNumber *)getActiveDataSubscriptionId {
    return @(-1);
}

- (NSDictionary *)getActiveSubscriptionInfo:(double)subscriberId {
    return @{};
}

- (NSNumber *)getActiveSubscriptionInfoCount {
    return @(0);
}

- (NSDictionary *)getActiveSubscriptionInfoForSimSlotIndex:(double)simSlotIndex {
    return @{};
}

- (NSArray<NSDictionary *> *)getActiveSubscriptionInfoList {
    return @[];
}

- (NSArray<NSDictionary *> *)getAllSubscriptionInfoList {
    return @[];
}

- (NSArray<NSDictionary *> *)getCompleteActiveSubscriptionInfoList {
    return @[];
}

- (NSNumber *)getDefaultDataSubscriptionId {
    return @(-1);
}

- (NSNumber *)getDefaultSmsSubscriptionId {
    return @(-1);
}

- (NSNumber *)getDefaultSubscriptionId {
    return @(-1);
}

- (NSNumber *)getSlotIndex:(double)subscriberId {
    return @(-1);
}

- (NSNumber *)getNoOfSIMSlotAvailable {
    return @(0);
}

- (NSNumber *)getSignalStrength:(double)subscriberId {
    return @(-1);
}

- (NSString *)getPhoneNumber:(double)subscriberId {
    return @"";
}

- (NSArray<NSString *> *)getAllPhoneNumbers {
    return @[];
}

- (NSNumber *)getSubscriberIdForPhoneNumber:(NSString *)phoneNumber {
    return @(-1);
}

- (NSNumber *)isActiveSubscriptionId:(double)subscriberId {
    return @(NO);
}

- (NSNumber *)isNetworkRoaming:(double)subscriberId {
    return @(NO);
}

- (NSNumber *)isAirplaneMode {
    return @(NO);
}

- (NSNumber *)isESIM:(double)subscriberId {
    return @(NO);
}

- (NSNumber *)isMobileDataEnabled:(double)subscriberId {
    return @(NO);
}

- (void)addOnAirplaneChangeListener {
    // No-op on iOS
}

- (void)addOnSimCardStateChangeListener {
    // No-op on iOS
}

- (void)removeOnAirplaneChangeListener {
    // No-op on iOS
}

- (void)removeOnSimCardStateChangeListener {
    // No-op on iOS
}

- (std::shared_ptr<facebook::react::TurboModule>)getTurboModule:
    (const facebook::react::ObjCTurboModule::InitParams &)params
{
    return std::make_shared<facebook::react::NativeSimcardInfoSpecJSI>(params);
}

@end
