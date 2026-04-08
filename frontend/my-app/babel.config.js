module.exports = function (api) {
  api.cache(true);

  const presets = ['babel-preset-expo'];

  try {
    require.resolve('nativewind/babel');
    presets.push('nativewind/babel');
  } catch {
    // NativeWind isn't installed yet; skip the plugin so bundling doesn't fail.
  }

  return {
    presets,
  };
};
