import { loginWithGoogle } from 'https://cdn.jsdelivr.net/gh/CyberGabri/api-moda@main/firebase-config.js?v=2';

const googleBtn = document.getElementById('googleLoginBtn');

if (googleBtn) {
    googleBtn.onclick = async (e) => {
        e.preventDefault();

        // Feedback visual
        const originalBtnText = googleBtn.innerHTML;
        googleBtn.innerHTML = 'Conectando ao Google...';
        googleBtn.disabled = true;
        googleBtn.style.opacity = '0.7';

        try {
            const user = await loginWithGoogle();
            
            console.log("Usuário autenticado:", user.displayName);
            alert(`Bem-vindo, ${user.displayName}!`);
            
            // Caminho para a sua pasta home/home.html
            window.location.href = './home/home.html'; 

        } catch (error) {
            console.error("Erro na autenticação:", error);
            
            // Tratamento de erro de domínio não autorizado (ajuda no debug)
            if (error.code === 'auth/unauthorized-domain') {
                alert('Erro: Domínio não autorizado no Firebase Console (127.0.0.1).');
            } else {
                alert('Falha no login. Verifique sua conexão ou se o pop-up foi bloqueado.');
            }

            // Restaurar botão
            googleBtn.innerHTML = originalBtnText;
            googleBtn.disabled = false;
            googleBtn.style.opacity = '1';
        }
    };
}