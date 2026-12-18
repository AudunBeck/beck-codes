{
  pkgs,
  lib,
  config,
  ...
}:
{
  languages.javascript = {
    enable = true;
    package = pkgs.nodejs_24;
    corepack.enable = true;
  };

  # See full reference at https://devenv.sh/reference/options/
}
