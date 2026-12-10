// Desde 09/12/2026 a Cobrança MC + CEF é um módulo da Base Central. Este endereço só leva para lá.
// ?antigo abre este app como era (conferência).
if (!/[?&]antigo/.test(location.search)) location.replace("https://pdr-aqui.github.io/base-central/#/cobranca" + (location.hash.length > 1 ? "/" + location.hash.slice(1) : ""));
