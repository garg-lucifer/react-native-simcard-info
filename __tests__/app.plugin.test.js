const mockWithPermissions = jest.fn((config, permissions) => ({
  ...config,
  _permissions: permissions,
}));

const mockCreateRunOncePlugin = jest.fn((plugin) => plugin);

jest.mock(
  'expo/config-plugins',
  () => ({
    AndroidConfig: {
      Permissions: {
        withPermissions: mockWithPermissions,
      },
    },
    createRunOncePlugin: mockCreateRunOncePlugin,
  }),
  { virtual: true }
);

const pkg = require('../package.json');
const withSimcardInfo = require('../app.plugin');

describe('Expo Config Plugin (app.plugin.js)', () => {
  beforeEach(() => {
    mockWithPermissions.mockClear();
  });

  it('registers plugin with createRunOncePlugin using package name and version', () => {
    expect(mockCreateRunOncePlugin).toHaveBeenCalledTimes(1);
    expect(mockCreateRunOncePlugin).toHaveBeenCalledWith(
      expect.any(Function),
      pkg.name,
      pkg.version
    );
  });

  it('adds default Android permissions', () => {
    const config = { name: 'TestApp', slug: 'test-app' };
    const result = withSimcardInfo(config);

    expect(mockWithPermissions).toHaveBeenCalledTimes(1);
    expect(mockWithPermissions).toHaveBeenCalledWith(config, [
      'android.permission.READ_PHONE_STATE',
      'android.permission.ACCESS_NETWORK_STATE',
    ]);
    expect(result._permissions).toEqual([
      'android.permission.READ_PHONE_STATE',
      'android.permission.ACCESS_NETWORK_STATE',
    ]);
  });

  it('adds optional Android permissions when enabled', () => {
    const config = { name: 'TestApp', slug: 'test-app' };
    const result = withSimcardInfo(config, {
      readPhoneNumbers: true,
      readBasicPhoneState: true,
    });

    expect(mockWithPermissions).toHaveBeenCalledTimes(1);
    expect(mockWithPermissions).toHaveBeenCalledWith(config, [
      'android.permission.READ_PHONE_STATE',
      'android.permission.ACCESS_NETWORK_STATE',
      'android.permission.READ_PHONE_NUMBERS',
      'android.permission.READ_BASIC_PHONE_STATE',
    ]);
    expect(result._permissions).toEqual([
      'android.permission.READ_PHONE_STATE',
      'android.permission.ACCESS_NETWORK_STATE',
      'android.permission.READ_PHONE_NUMBERS',
      'android.permission.READ_BASIC_PHONE_STATE',
    ]);
  });

  it('returns config unchanged when all permissions are disabled', () => {
    const config = { name: 'TestApp', slug: 'test-app' };
    const result = withSimcardInfo(config, {
      readPhoneState: false,
      accessNetworkState: false,
    });

    expect(mockWithPermissions).not.toHaveBeenCalled();
    expect(result).toBe(config);
  });
});
