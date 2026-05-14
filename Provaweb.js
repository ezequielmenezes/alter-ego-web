// Variável que controla a transformação
let sc_ezequiel_transformado = false;

// Função responsável por trocar os dados da página
function sc_ezequiel_transformar(){

    // Captura os elementos HTML
    const nome = document.getElementById("sc_ezequiel_nome");
    const idade = document.getElementById("sc_ezequiel_idade");
    const foto = document.getElementById("sc_ezequiel_foto");
    const hobby = document.getElementById("sc_ezequiel_hobby");
    const comida = document.getElementById("sc_ezequiel_comida");
    const descricao = document.getElementById("sc_ezequiel_descricao");
    const extra1Titulo = document.getElementById("sc_ezequiel_extra1_titulo");
    const extra1 = document.getElementById("sc_ezequiel_extra1");
    const extra2Titulo = document.getElementById("sc_ezequiel_extra2_titulo");
    const extra2 = document.getElementById("sc_ezequiel_extra2");
    const body = document.getElementById("sc_ezequiel_body");

    // Verifica se está transformado
    if(!sc_ezequiel_transformado){

        // Dados do herói
        nome.innerText = "Batman";
        idade.innerText = "Herói de Gotham";
        foto.src = "img/heroi.jpg";

        hobby.innerText = "Combater o crime";
        comida.innerText = "Lanches rápidos na Batcaverna";

        descricao.innerText =
        "Bilionário durante o dia e vigilante durante a noite.";

        extra1Titulo.innerText = "Superpoder";
        extra1.innerText =
        "Inteligência avançada e combate estratégico.";

        extra2Titulo.innerText = "Equipamento";
        extra2.innerText =
        "Batmóvel, gadgets e armadura tecnológica.";

        // Adiciona a classe do modo herói
        body.classList.add("sc_ezequiel_heroi");

        // Atualiza estado
        sc_ezequiel_transformado = true;

    }else{

        // Volta para os dados normais
        nome.innerText = "Ezequiel Lucas";
        idade.innerText = "20 anos";
        foto.src = "img/eu.jpg";

        hobby.innerText = "Corinthians e academia";
        comida.innerText = "Hambúrguer, pizza e churrasco";

        descricao.innerText =
        "Sou estudante de ADS, gosto de tecnologia, academia e concursos policiais.";

        extra1Titulo.innerText = "Objetivo";
        extra1.innerText =
        "Me tornar policial militar.";

        extra2Titulo.innerText = "Filme Favorito";
        extra2.innerText =
        "Batman: O Cavaleiro das Trevas";

        // Remove a classe do modo herói
        body.classList.remove("sc_ezequiel_heroi");

        // Atualiza estado
        sc_ezequiel_transformado = false;
    }
}