const marcador = document.getElementById('marcador');
const ativar = document.getElementById('btnativar');
const desativar = document.getElementById('iddesativar');
const resetar = document.getElementById('reset')
function btnativar(){
 tempo = setInterval(function() { 
    document.getElementById ("btnativar").disabled = true;
        var cronometro = document.getElementById('marcador').innerHTML;
        var soma = parseInt(cronometro) + 1;
        document.getElementById('marcador').innerHTML = soma;
    }, 1000);
}

 
function iddesativar(){
    clearInterval(tempo)
    document.getElementById ("btnativar").disabled = false;

}

    function reset(){
    iddesativar();
     document.getElementById('marcador').innerHTML = 0;
    document.getElementById ("btnativar").disabled = false;
    }
ativar.addEventListener('click', btnativar);
desativar.addEventListener('click', iddesativar);
resetar.addEventListener('click', reset);