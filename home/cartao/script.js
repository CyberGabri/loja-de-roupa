document.addEventListener('DOMContentLoaded', () => {
    const cardNum = document.getElementById('cardNum');
    const cardName = document.getElementById('cardName');
    const cardExpiry = document.getElementById('cardExpiry');
    const cardCvc = document.getElementById('cardCvc');
    const cardInner = document.getElementById('cardInner');
    const cepInput = document.getElementById('cep');
    const checkoutForm = document.getElementById('checkoutForm');
    const successModal = document.getElementById('successModal');

    // Máscara de CEP (00000-000)
    cepInput.addEventListener('input', (e) => {
        let val = e.target.value.replace(/\D/g, '');
        if (val.length > 5) {
            val = val.substring(0, 5) + '-' + val.substring(5, 8);
        }
        e.target.value = val;
    });

    // Número do Cartão e Detecção de Bandeira
    cardNum.addEventListener('input', (e) => {
        let val = e.target.value.replace(/\D/g, '');
        // Adiciona espaços a cada 4 números
        let formatted = val.replace(/(.{4})/g, '$1 ').trim();
        e.target.value = formatted;
        
        document.getElementById('displayNum').innerText = formatted || "**** **** **** ****";

        // Detectar Bandeira Simples
        const brandBox = document.getElementById('cardBrand');
        if (val.startsWith('4')) {
            brandBox.innerHTML = '<i class="fa-brands fa-cc-visa text-3xl"></i>';
        } else if (val.startsWith('5')) {
            brandBox.innerHTML = '<i class="fa-brands fa-cc-mastercard text-3xl"></i>';
        } else {
            brandBox.innerText = 'DIAMOND';
        }
    });

    // Nome no Cartão
    cardName.addEventListener('input', (e) => {
        document.getElementById('displayName').innerText = e.target.value || "NOME NO CARTÃO";
    });

    // Validade (MM/AA)
    cardExpiry.addEventListener('input', (e) => {
        let val = e.target.value.replace(/\D/g, '');
        if (val.length >= 2) {
            val = val.substring(0, 2) + '/' + val.substring(2, 4);
        }
        e.target.value = val;
        document.getElementById('displayExpiry').innerText = val || "MM/AA";
    });

    // Giro do Cartão ao focar no CVC
    cardCvc.addEventListener('focus', () => {
        cardInner.classList.add('flip-card');
    });

    cardCvc.addEventListener('blur', () => {
        cardInner.classList.remove('flip-card');
    });

    cardCvc.addEventListener('input', (e) => {
        document.getElementById('displayCvc').innerText = e.target.value || "***";
    });

    // Envio do Formulário
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // Aqui você integraria com sua API de pagamento
        successModal.classList.remove('hidden');
    });
});