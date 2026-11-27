# Login Google web — implementação atual

**Revisão:** 26/11/2026. O botão oficial está integrado à tela de login web por GoogleSignInButton.web.tsx. Quando EXPO_PUBLIC_GOOGLE_CLIENT_ID está definido no build, abre /google-signin.html e troca o ID token pela sessão SYNC via POST /api/auth/google.

O componente valida origem/janela do postMessage; o backend valida assinatura, emissor, audiência e validade pela biblioteca google-auth-library. O iframe tem CSP própria com exceção de CSS exigida pelo fornecedor; JavaScript inline permanece bloqueado.

- [Configuração OAuth, deploy e associação de contas](../GOOGLE_LOGIN_DEPLOY.md).
- [Autenticação e identidade](../DOCUMENTACAO.md#autenticacao-e-identidade).
- [Requisitos atuais](../IMPLEMENTACOES_REQUISITOS.md).

Android/iOS não são habilitados por este botão web. Client ID é configuração pública; segredos administrativos e Client Secret não devem ser inseridos no frontend.
