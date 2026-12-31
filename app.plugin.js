function loadConfigPlugins() {
  try {
    return require('expo/config-plugins');
  } catch {
    return require('@expo/config-plugins');
  }
}

const { AndroidConfig, createRunOncePlugin } = loadConfigPlugins();
const pkg = require('./package.json');

const withSimcardInfo = (config, props = {}) => {
  const {
    readPhoneState = true,
    accessNetworkState = true,
    readPhoneNumbers = false,
    readBasicPhoneState = false,
  } = props;

  const permissions = [];

  if (readPhoneState) {
    permissions.push('android.permission.READ_PHONE_STATE');
  }
  if (accessNetworkState) {
    permissions.push('android.permission.ACCESS_NETWORK_STATE');
  }
  if (readPhoneNumbers) {
    permissions.push('android.permission.READ_PHONE_NUMBERS');
  }
  if (readBasicPhoneState) {
    permissions.push('android.permission.READ_BASIC_PHONE_STATE');
  }

  if (permissions.length === 0) {
    return config;
  }

  return AndroidConfig.Permissions.withPermissions(config, permissions);
};

module.exports = createRunOncePlugin(withSimcardInfo, pkg.name, pkg.version);
