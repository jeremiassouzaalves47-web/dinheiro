function simularInvestimento() {
            const mensal = parseFloat(document.getElementById('valor-mensal').value) || 0;
            const resultado = document.getElementById('resultado-investimento');

            if (isNaN(mensal) || mensal <= 0) {
                resultado.textContent = "Por favor, digite um valor mensal válido.";
                return;
            }

            let total = 0;
            const taxa = 0.008; // Taxa estimada de juros/rendimento mensal (~0.8%)
            
            // Simula 12 meses acumulando o valor mensal + juros compostos
            for(let i = 0; i < 12; i++) {
                total = (total + mensal) * (1 + taxa);
            }

            resultado.textContent = `Após 1 ano investindo R$ ${mensal.toFixed(2)} por mês, o montante estimado será de aproximadamente R$ ${total.toFixed(2)}`;
        }