# デプロイ

デプロイの設定は [GitHub Actions のワークフロー](../.github/workflows/deploy.yaml) を参照する。

XServer の公開ディレクトリにある `.user.ini` と `.htaccess` はサーバー側で管理する。

GitHub Actions には、ワークフローが参照する secrets を設定する。
