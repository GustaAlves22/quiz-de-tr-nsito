// =====================
// VARIÁVEIS GLOBAIS
// =====================
let perguntas = [];
let perguntaAtual = 0;
let pontuacao = 0;
let nomeUsuario = '';
let cursoUsuario = '';
let tipoPergunta = 'multipla';
let pulosRestantes = 3;
let respondeuAtual = false;

// =====================
// BANCO DE PERGUNTAS — 100 MÚLTIPLA ESCOLHA
// =====================
const bancoPerguntas = {
  transito: [
    {
      pergunta: "Qual é a velocidade máxima permitida em vias urbanas, segundo o Código de Trânsito Brasileiro?",
      correta: "60 km/h",
      opcoes: ["40 km/h", "60 km/h", "80 km/h", "100 km/h"],
      explicacao: "O CTB (art. 61) define 60 km/h como limite padrão em vias urbanas. Vias de trânsito rápido podem ter até 80 km/h e vias locais até 30 km/h, desde que sinalizado.",
      icone: "velocidade"
    },
    {
      pergunta: "O que significa a faixa de pedestre pintada no asfalto?",
      correta: "Local onde pedestres têm prioridade de travessia",
      opcoes: ["Local onde veículos têm prioridade", "Local onde pedestres têm prioridade de travessia", "Área de estacionamento", "Área exclusiva para ciclistas"],
      explicacao: "Pela lei, o motorista é obrigado a parar antes da faixa quando há pedestre aguardando ou atravessando. Desrespeitar isso gera multa grave e 5 pontos na CNH.",
      icone: "pedestre"
    },
    {
      pergunta: "Qual é a principal causa de acidentes de trânsito no Brasil?",
      correta: "Excesso de velocidade e distração",
      opcoes: ["Chuva e neblina", "Problemas mecânicos", "Excesso de velocidade e distração", "Sinalização inadequada"],
      explicacao: "Dados do Ministério da Saúde apontam excesso de velocidade e distração (principalmente celular) como principais causas. Juntos, respondem por mais de 60% das mortes no trânsito.",
      icone: "perigo"
    },
    {
      pergunta: "O que significa a campanha Maio Amarelo?",
      correta: "Movimento de conscientização sobre segurança no trânsito",
      opcoes: ["Campanha de vacinação", "Movimento de conscientização sobre segurança no trânsito", "Mês de prevenção ao câncer", "Campanha ambiental"],
      explicacao: "O Maio Amarelo nasceu no Brasil em 2014 e hoje é um movimento mundial. A cor amarela foi escolhida por representar 'atenção', assim como o sinal amarelo do semáforo.",
      icone: "maioamarelo"
    },
    {
      pergunta: "Qual o limite de álcool no sangue permitido para motoristas no Brasil?",
      correta: "Zero — tolerância zero",
      opcoes: ["0,5 g/L", "0,2 g/L", "Zero — tolerância zero", "1,0 g/L"],
      explicacao: "Desde 2012, a Lei Seca brasileira tem tolerância zero. Qualquer quantidade detectada no etilômetro já caracteriza infração gravíssima, com multa, suspensão da CNH e até prisão.",
      icone: "alcool"
    },
    {
      pergunta: "O uso do cinto de segurança é obrigatório para quais passageiros?",
      correta: "Todos os ocupantes do veículo",
      opcoes: ["Apenas o motorista", "Motorista e passageiro da frente", "Todos os ocupantes do veículo", "Apenas crianças"],
      explicacao: "O cinto é obrigatório para todos os ocupantes em todos os bancos. Em uma colisão a 50 km/h, um passageiro sem cinto torna-se um projétil que pode matar outras pessoas no veículo.",
      icone: "cinto"
    },
    {
      pergunta: "Até que idade a criança deve usar cadeirinha no carro?",
      correta: "Até 7 anos e meio",
      opcoes: ["Até 5 anos", "Até 7 anos e meio", "Até 10 anos", "Até 12 anos"],
      explicacao: "A resolução CONTRAN 619/2016 define que crianças até 7,5 anos ou abaixo de 1,45 m devem usar assento de retenção adequado ao peso.",
      icone: "cadeirinha"
    },
    {
      pergunta: "O que o motorista deve fazer ao se aproximar de uma faixa de pedestre sem semáforo?",
      correta: "Reduzir a velocidade e dar preferência ao pedestre",
      opcoes: ["Acelerar para passar antes do pedestre", "Buzinar para avisar o pedestre", "Reduzir a velocidade e dar preferência ao pedestre", "Parar somente se o pedestre já estiver na faixa"],
      explicacao: "O motorista deve reduzir a velocidade e parar antes da faixa sempre que houver pedestre aguardando, não apenas quando ele já estiver atravessando.",
      icone: "pedestre"
    },
    {
      pergunta: "Qual sinal indica que é proibido ultrapassar?",
      correta: "Linha dupla contínua no centro da pista",
      opcoes: ["Linha tracejada no centro da pista", "Linha dupla contínua no centro da pista", "Seta indicativa no asfalto", "Placa de velocidade máxima"],
      explicacao: "A linha dupla contínua (amarela) no centro da pista indica que a ultrapassagem é proibida nos dois sentidos. A linha tracejada indica que é permitida com segurança.",
      icone: "proibido-ultrapassar"
    },
    {
      pergunta: "Quantas mortes ocorrem por dia no trânsito brasileiro, em média?",
      correta: "Aproximadamente 35 mortes por dia",
      opcoes: ["Aproximadamente 5 mortes por dia", "Aproximadamente 15 mortes por dia", "Aproximadamente 35 mortes por dia", "Aproximadamente 80 mortes por dia"],
      explicacao: "O Brasil registra cerca de 35 mortes por dia no trânsito, somando aproximadamente 33 mil mortes por ano.",
      icone: "perigo"
    },
    {
      pergunta: "O uso do celular ao volante é permitido em qual situação?",
      correta: "Nunca, mesmo parado em semáforo",
      opcoes: ["Quando o veículo está parado no semáforo", "Apenas para chamadas de emergência", "Nunca, mesmo parado em semáforo", "Quando se usa o viva-voz"],
      explicacao: "O CTB proíbe o uso do celular em qualquer situação ao volante, inclusive parado no semáforo. A infração é gravíssima: multa de R$ 293,47 e 7 pontos na CNH.",
      icone: "celular"
    },
    {
      pergunta: "O que é a 'zona escolar' no trânsito?",
      correta: "Área próxima a escolas com limite de velocidade reduzido",
      opcoes: ["Rua exclusiva para ônibus escolares", "Área próxima a escolas com limite de velocidade reduzido", "Estacionamento para veículos de escola", "Área sem sinalização"],
      explicacao: "A zona escolar é a área de até 250 metros ao redor de escolas, com limite de velocidade reduzido e sinalização reforçada.",
      icone: "zona-escolar"
    },
    {
      pergunta: "Qual é a distância segura de seguimento recomendada entre veículos?",
      correta: "Depende da velocidade — geralmente 2 segundos de distância",
      opcoes: ["1 metro por km/h de velocidade", "Depende da velocidade — geralmente 2 segundos de distância", "5 metros fixos", "10 metros fixos"],
      explicacao: "A regra dos 2 segundos: escolha uma referência fixa e o tempo entre o carro à frente e o seu passar por ela deve ser de ao menos 2 segundos. Em chuva, dobre.",
      icone: "distancia"
    },
    {
      pergunta: "O que o condutor deve fazer ao perceber cansaço durante uma viagem longa?",
      correta: "Parar em local seguro e descansar",
      opcoes: ["Aumentar o volume do rádio para se manter acordado", "Tomar muito café e continuar", "Parar em local seguro e descansar", "Ligar o ar-condicionado no máximo"],
      explicacao: "Micro-sonos duram de 3 a 30 segundos. A 100 km/h, 3 segundos significa percorrer mais de 80 metros às cegas. A única solução real é descansar.",
      icone: "sono"
    },
    {
      pergunta: "A cor amarela utilizada na campanha Maio Amarelo representa o quê?",
      correta: "Atenção — o mesmo significado do semáforo amarelo",
      opcoes: ["Alegria e esperança", "Atenção — o mesmo significado do semáforo amarelo", "Luto pelas vítimas", "Velocidade e movimento"],
      explicacao: "O amarelo do semáforo pede atenção e preparação. A campanha usa essa cor para lembrar que o trânsito exige foco, cuidado e responsabilidade.",
      icone: "maioamarelo"
    },
    {
      pergunta: "Qual é o documento obrigatório que o motorista deve portar ao dirigir?",
      correta: "Carteira Nacional de Habilitação (CNH)",
      opcoes: ["Certificado de Registro do Veículo", "Carteira Nacional de Habilitação (CNH)", "Seguro obrigatório", "Documento do passageiro"],
      explicacao: "A CNH é o documento pessoal que comprova habilitação para dirigir. O CRLV (documento do veículo) também é obrigatório, mas a CNH é o documento do condutor.",
      icone: "cnh"
    },
    {
      pergunta: "Qual é a finalidade da luz indicadora de seta no painel do veículo?",
      correta: "Sinalizar mudança de direção ou de faixa",
      opcoes: ["Aumentar a iluminação do veículo", "Sinalizar mudança de direção ou de faixa", "Avisar sobre freio de estacionamento", "Indicar a marcha engatada"],
      explicacao: "A seta (pisca) deve ser acionada antes de qualquer mudança de direção ou de faixa, dando tempo para os outros motoristas se prepararem.",
      icone: "seta"
    },
    {
      pergunta: "Quando o semáforo estiver verde e um pedestre estiver atravessando, o que o motorista deve fazer?",
      correta: "Dar preferência ao pedestre",
      opcoes: ["Acelerar para passar rápido", "Dar preferência ao pedestre", "Buzinar para ele sair da faixa", "Parar somente se o pedestre estiver no meio da pista"],
      explicacao: "O pedestre tem sempre prioridade sobre os veículos, mesmo quando o sinal está verde para o motorista. A vida humana prevalece sobre qualquer regra de sinalização.",
      icone: "pedestre"
    },
    {
      pergunta: "O que indica a placa de trânsito com fundo azul e letra 'P'?",
      correta: "Estacionamento permitido",
      opcoes: ["Proibido estacionar", "Estacionamento permitido", "Ponto de ônibus", "Parada obrigatória"],
      explicacao: "As placas de fundo azul são indicativas e informativas. A letra 'P' em fundo azul indica que o estacionamento é permitido no local.",
      icone: "estacionamento"
    },
    {
      pergunta: "O uso de faróis baixos durante o dia em rodovias é:",
      correta: "Obrigatório",
      opcoes: ["Opcional", "Obrigatório", "Permitido apenas à noite", "Proibido"],
      explicacao: "O CTB (art. 40-A) torna obrigatório o uso de farol baixo durante o dia em rodovias, aumentando a visibilidade do veículo.",
      icone: "farol"
    },
    {
      pergunta: "Qual é a atitude correta ao avistar um animal na pista?",
      correta: "Reduzir a velocidade e parar se necessário",
      opcoes: ["Acelerar para passar logo", "Buzinar para espantar o animal", "Reduzir a velocidade e parar se necessário", "Ultrapassar pelo acostamento"],
      explicacao: "Animais na pista são imprevisíveis. Buzinar pode assustá-los e piorar a situação. Reduzir a velocidade e aguardar é a atitude mais segura.",
      icone: "perigo"
    },
    {
      pergunta: "Em situações de neblina intensa, qual farol deve ser usado?",
      correta: "Farol baixo ou luz de neblina",
      opcoes: ["Farol alto", "Farol baixo ou luz de neblina", "Pisca-alerta", "Farol de milha"],
      explicacao: "O farol alto em neblina cria reflexo nas partículas de água. O farol baixo ou o farol de neblina projeta a luz para baixo, iluminando melhor a pista.",
      icone: "farol"
    },
    {
      pergunta: "Quanto tempo dura a validade da CNH na categoria B para adultos até 50 anos?",
      correta: "10 anos",
      opcoes: ["5 anos", "10 anos", "8 anos", "12 anos"],
      explicacao: "Para motoristas de 18 a 50 anos, a CNH tem validade de 10 anos. De 50 a 70 anos, passa a ser de 5 anos. Acima de 70 anos, a validade é de apenas 3 anos.",
      icone: "cnh"
    },
    {
      pergunta: "O que significa a placa triangular com ponto de exclamação?",
      correta: "Atenção — perigo geral",
      opcoes: ["Proibido ultrapassar", "Atenção — perigo geral", "Obrigação de parar", "Indicação de rota"],
      explicacao: "Placas triangulares com borda vermelha alertam o motorista sobre perigo à frente. O ponto de exclamação indica perigo geral sem especificação do tipo.",
      icone: "advertencia"
    },
    {
      pergunta: "Qual é a função do cinto de três pontos?",
      correta: "Manter o ocupante preso em caso de colisão",
      opcoes: ["Aumentar o conforto do banco", "Manter o ocupante preso em caso de colisão", "Proteger só a cabeça", "Aumentar a velocidade segura"],
      explicacao: "O cinto de três pontos distribui a força de impacto pelo tórax, clavícula e pelve, reduzindo em até 45% o risco de morte em colisões frontais.",
      icone: "cinto"
    },
    {
      pergunta: "O que é uma lombada no trânsito?",
      correta: "Obstáculo físico para reduzir a velocidade",
      opcoes: ["Tipo de sinalização luminosa", "Obstáculo físico para reduzir a velocidade", "Área de estacionamento", "Faixa exclusiva para ônibus"],
      explicacao: "A lombada é um obstáculo físico que obriga os veículos a reduzirem a velocidade. Deve ser sinalizada e respeitada para evitar danos ao veículo e acidentes.",
      icone: "advertencia"
    },
    {
      pergunta: "O que significa a placa de 'Pare'?",
      correta: "Obrigação de parar completamente",
      opcoes: ["Atenção para perigo", "Obrigação de parar completamente", "Proibido estacionar", "Velocidade máxima"],
      explicacao: "A placa de PARE exige parada total do veículo antes de prosseguir. Desrespeitá-la é infração gravíssima.",
      icone: "advertencia"
    },
    {
      pergunta: "É obrigatório usar capacete em motocicletas?",
      correta: "Sim, para motorista e passageiro",
      opcoes: ["Apenas para o passageiro", "Sim, para motorista e passageiro", "Apenas em rodovias", "Não é obrigatório"],
      explicacao: "O uso de capacete é obrigatório para condutores e passageiros de motocicletas em qualquer situação. Reduz em até 40% o risco de morte.",
      icone: "capacete"
    },
    {
      pergunta: "Qual é a idade mínima para tirar a CNH no Brasil?",
      correta: "18 anos para categoria B",
      opcoes: ["16 anos", "18 anos para categoria B", "21 anos", "25 anos"],
      explicacao: "A idade mínima para obter a CNH categoria B (carros de passeio) é 18 anos.",
      icone: "cnh"
    },
    {
      pergunta: "É permitido dirigir com o pé descalço?",
      correta: "Não, é proibido",
      opcoes: ["Sim, se o pé estiver limpo", "Não, é proibido", "Apenas em emergências", "Apenas à noite"],
      explicacao: "Dirigir descalço é proibido pelo CTB, pois compromete o controle do veículo.",
      icone: "proibido"
    },
    {
      pergunta: "O que é considerado ultrapassagem perigosa?",
      correta: "Quando não há visibilidade suficiente",
      opcoes: ["Quando o veículo é rápido", "Quando não há visibilidade suficiente", "Quando é feita à noite", "Quando o motorista está cansado"],
      explicacao: "Ultrapassagem perigosa ocorre quando não há visibilidade adequada do trânsito no sentido contrário. É infração gravíssima.",
      icone: "proibido-ultrapassar"
    },
    {
      pergunta: "Qual é o limite de velocidade em zona escolar?",
      correta: "Geralmente 30 km/h",
      opcoes: ["40 km/h", "Geralmente 30 km/h", "50 km/h", "60 km/h"],
      explicacao: "Em zonas escolares, o limite é reduzido para 30 km/h durante o horário de funcionamento das escolas.",
      icone: "zona-escolar"
    },
    {
      pergunta: "O que é o exame toxicológico?",
      correta: "Exame obrigatório para renovação da CNH em categorias C, D e E",
      opcoes: ["Teste de álcool no sangue", "Exame obrigatório para renovação da CNH em categorias C, D e E", "Verificação de visão", "Teste de reflexos"],
      explicacao: "O exame toxicológico detecta substâncias psicoativas e é obrigatório para renovação da CNH nas categorias C, D e E.",
      icone: "alcool"
    },
    {
      pergunta: "Qual é a velocidade máxima permitida em rodovias federais para carros de passeio?",
      correta: "110 km/h",
      opcoes: ["80 km/h", "100 km/h", "110 km/h", "120 km/h"],
      explicacao: "O CTB estabelece 110 km/h como limite máximo para automóveis em rodovias de pista simples e 120 km/h para rodovias de pista dupla, quando sinalizado.",
      icone: "velocidade"
    },
    {
      pergunta: "O que deve fazer o motorista ao ouvir a sirene de uma ambulância?",
      correta: "Dar passagem imediata, puxando para a direita",
      opcoes: ["Acelerar para não atrasar o socorro", "Parar no meio da pista", "Dar passagem imediata, puxando para a direita", "Ignorar e continuar normalmente"],
      explicacao: "Veículos de emergência com sirene ligada têm prioridade de passagem. O motorista deve se deslocar para a direita e, se necessário, parar para dar passagem.",
      icone: "perigo"
    },
    {
      pergunta: "Qual a penalidade para quem avança o sinal vermelho?",
      correta: "Infração gravíssima, 7 pontos na CNH e multa",
      opcoes: ["Infração leve, advertência", "Infração média, 4 pontos", "Infração grave, 5 pontos", "Infração gravíssima, 7 pontos na CNH e multa"],
      explicacao: "Avançar o sinal vermelho é infração gravíssima com multa de R$ 293,47 e 7 pontos na CNH, além de poder resultar em suspensão da habilitação.",
      icone: "advertencia"
    },
    {
      pergunta: "Quantos pontos na CNH levam à suspensão da habilitação?",
      correta: "20 pontos em 12 meses",
      opcoes: ["10 pontos em 12 meses", "15 pontos em 12 meses", "20 pontos em 12 meses", "30 pontos em 12 meses"],
      explicacao: "A CNH é suspensa quando o motorista acumula 20 pontos em 12 meses. Para motoristas com apenas uma infração gravíssima, o limite cai para 20 pontos.",
      icone: "cnh"
    },
    {
      pergunta: "O que é a 'regra da direita' em cruzamentos sem sinalização?",
      correta: "O veículo que vem pela direita tem preferência",
      opcoes: ["O veículo maior tem preferência", "O veículo que vem pela direita tem preferência", "O veículo que vem pela esquerda tem preferência", "O veículo mais rápido tem preferência"],
      explicacao: "Em cruzamentos sem sinalização, o veículo que se aproximar pela direita tem preferência de passagem. É uma regra fundamental do CTB.",
      icone: "seta"
    },
    {
      pergunta: "Qual é a cor das placas de regulamentação (proibição/obrigação)?",
      correta: "Fundo branco com bordas e símbolos vermelhos e pretos",
      opcoes: ["Fundo azul com símbolos brancos", "Fundo amarelo com bordas pretas", "Fundo branco com bordas e símbolos vermelhos e pretos", "Fundo verde com letras brancas"],
      explicacao: "As placas de regulamentação têm fundo branco, bordas vermelhas e símbolos pretos e vermelhos. Indicam proibições, restrições e obrigações.",
      icone: "proibido"
    },
    {
      pergunta: "O que significa o pisca-alerta no veículo?",
      correta: "Sinalização de emergência ou parada obrigatória",
      opcoes: ["Que o veículo vai virar à direita", "Que o veículo vai virar à esquerda", "Sinalização de emergência ou parada obrigatória", "Que o motorista quer ultrapassar"],
      explicacao: "O pisca-alerta (hazard) sinaliza emergência ou parada forçada. Não deve ser usado como cortesia ao ser ultrapassado nem para estacionar em local proibido.",
      icone: "advertencia"
    },
    {
      pergunta: "Em qual situação é permitido parar no acostamento de uma rodovia?",
      correta: "Somente em caso de emergência ou pane",
      opcoes: ["Para fazer uma ligação telefônica", "Para descansar brevemente", "Somente em caso de emergência ou pane", "Para verificar o mapa"],
      explicacao: "O acostamento é destinado exclusivamente a paradas de emergência. Parar no acostamento por razões não emergenciais é infração.",
      icone: "perigo"
    },
    {
      pergunta: "Qual é a velocidade máxima permitida para motocicletas em rodovias federais?",
      correta: "100 km/h",
      opcoes: ["80 km/h", "100 km/h", "110 km/h", "120 km/h"],
      explicacao: "Motocicletas têm limite de 100 km/h em rodovias federais, inferior ao limite de carros de passeio, por conta da menor estabilidade.",
      icone: "velocidade"
    },
    {
      pergunta: "O que indica a placa com fundo verde e letras brancas nas rodovias?",
      correta: "Indicação de destino e distâncias",
      opcoes: ["Proibição de trânsito", "Indicação de destino e distâncias", "Velocidade máxima", "Área de estacionamento"],
      explicacao: "Placas de fundo verde são indicativas de orientação de rota — mostram destinos, distâncias e saídas em rodovias.",
      icone: "seta"
    },
    {
      pergunta: "Qual é a multa por dirigir falando ao celular?",
      correta: "R$ 293,47 e 7 pontos na CNH",
      opcoes: ["R$ 88,38 e 3 pontos", "R$ 130,16 e 4 pontos", "R$ 195,23 e 5 pontos", "R$ 293,47 e 7 pontos na CNH"],
      explicacao: "Usar o celular ao volante é infração gravíssima: multa de R$ 293,47 e 7 pontos na CNH. Reincidentes podem ter a habilitação suspensa.",
      icone: "celular"
    },
    {
      pergunta: "Qual distância mínima deve-se guardar ao estacionar próximo a uma esquina?",
      correta: "5 metros",
      opcoes: ["2 metros", "3 metros", "5 metros", "10 metros"],
      explicacao: "O CTB proíbe estacionar a menos de 5 metros de esquinas e bocas de lobo, pois prejudica a visibilidade de motoristas e pedestres.",
      icone: "estacionamento"
    },
    {
      pergunta: "O que é 'racha' no trânsito?",
      correta: "Competição de velocidade não autorizada entre veículos",
      opcoes: ["Tipo de freada brusca", "Competição de velocidade não autorizada entre veículos", "Manobra de estacionamento", "Sinalização de emergência"],
      explicacao: "Participar de 'racha' é crime previsto no CTB, com pena de 6 meses a 3 anos de prisão e apreensão do veículo.",
      icone: "velocidade"
    },
    {
      pergunta: "Qual é a definição de 'condutor habilitado'?",
      correta: "Quem possui CNH válida e adequada à categoria do veículo",
      opcoes: ["Quem sabe dirigir bem", "Quem possui CNH válida e adequada à categoria do veículo", "Quem nunca recebeu multa", "Quem tem mais de 5 anos de experiência"],
      explicacao: "Condutor habilitado é aquele que possui CNH válida e na categoria correspondente ao veículo que está dirigindo.",
      icone: "cnh"
    },
    {
      pergunta: "Qual o peso máximo de carga que um veículo pode transportar?",
      correta: "O peso indicado na Capacidade Máxima de Tração (CMT) do veículo",
      opcoes: ["500 kg para qualquer veículo", "O peso indicado na Capacidade Máxima de Tração (CMT) do veículo", "1.000 kg para utilitários", "Não há limite definido"],
      explicacao: "Cada veículo tem sua CMT definida pelo fabricante e homologada pelo DENATRAN. Exceder esse limite é infração e causa desgaste prematuro do veículo.",
      icone: "documento"
    },
    {
      pergunta: "Em caso de acidente sem vítimas, o que os motoristas devem fazer?",
      correta: "Anotar dados, assinar um formulário e avisar a seguradora",
      opcoes: ["Sair do local o mais rápido possível", "Anotar dados, assinar um formulário e avisar a seguradora", "Acionar imediatamente a polícia mesmo sem vítimas", "Aguardar a polícia por horas sem resolver nada"],
      explicacao: "Em acidentes sem vítimas, os envolvidos podem resolver entre si com formulário de constatação amigável, acionando as seguradoras. Se houver divergência, chame a polícia.",
      icone: "documento"
    },
    {
      pergunta: "Qual o significado da sinalização horizontal com faixas amarelas no chão?",
      correta: "Separação de sentidos opostos de tráfego",
      opcoes: ["Área de estacionamento", "Separação de sentidos opostos de tráfego", "Indicação de velocidade máxima", "Área de pedestres"],
      explicacao: "Marcações amarelas no centro da pista separam sentidos opostos de circulação. Linhas brancas separam faixas do mesmo sentido.",
      icone: "proibido-ultrapassar"
    },
    {
      pergunta: "Qual é o prazo para pagar uma multa de trânsito com 20% de desconto?",
      correta: "Até 30 dias após a notificação",
      opcoes: ["Até 15 dias", "Até 30 dias após a notificação", "Até 60 dias", "Até 90 dias"],
      explicacao: "O motorista tem 30 dias após receber a notificação de autuação para pagar a multa com 20% de desconto, antes de entrar com recurso.",
      icone: "documento"
    },
    {
      pergunta: "O que é a CNH provisória?",
      correta: "Habilitação temporária emitida após aprovação nas provas",
      opcoes: ["CNH de motorista estrangeiro", "Habilitação temporária emitida após aprovação nas provas", "Documento para motos pequenas", "Permissão de dirigir sem aula"],
      explicacao: "A Permissão Para Dirigir (PPD) é emitida após a aprovação nos exames e tem validade de 1 ano. Após esse período, torna-se CNH definitiva se não houver infrações graves.",
      icone: "cnh"
    },
    {
      pergunta: "Qual é a função do airbag no veículo?",
      correta: "Proteger o ocupante em caso de colisão frontal",
      opcoes: ["Melhorar a aerodinâmica do carro", "Proteger o ocupante em caso de colisão frontal", "Controlar a temperatura interna", "Reduzir o ruído do motor"],
      explicacao: "O airbag infla em milissegundos após uma colisão, formando um 'travesseiro' de ar que absorve o impacto e protege cabeça e tórax do ocupante.",
      icone: "cinto"
    },
    {
      pergunta: "Qual é a velocidade máxima para veículos pesados em rodovias?",
      correta: "90 km/h",
      opcoes: ["70 km/h", "80 km/h", "90 km/h", "100 km/h"],
      explicacao: "Caminhões e ônibus têm limite de 90 km/h em rodovias de pista simples e 100 km/h em pistas duplas, em razão do maior risco de acidentes graves.",
      icone: "velocidade"
    },
    {
      pergunta: "O que é 'hidroplanagem'?",
      correta: "Perda de contato dos pneus com o asfalto por excesso de água",
      opcoes: ["Derrapagem em curvas secas", "Perda de contato dos pneus com o asfalto por excesso de água", "Freada brusca em descidas", "Travamento das rodas dianteiras"],
      explicacao: "A hidroplanagem ocorre quando há uma camada de água entre os pneus e o asfalto, fazendo o motorista perder o controle do veículo. Velocidade reduzida e pneus calibrados previnem.",
      icone: "perigo"
    },
    {
      pergunta: "Qual é a obrigação do pedestre em uma via sem calçada?",
      correta: "Caminhar no acostamento, de frente para os veículos",
      opcoes: ["Caminhar no meio da pista", "Caminhar no acostamento, de frente para os veículos", "Caminhar no acostamento, de costas para os veículos", "Usar o asfalto quando não há calçada"],
      explicacao: "Sem calçada, o pedestre deve usar o acostamento caminhando de frente para os veículos, aumentando sua visibilidade e capacidade de reação.",
      icone: "pedestre"
    },
    {
      pergunta: "O que é 'conversão à esquerda' e quando é proibida?",
      correta: "Quando há placa proibindo ou linha contínua",
      opcoes: ["Nunca é proibida", "Quando há placa proibindo ou linha contínua", "Apenas à noite", "Apenas em rodovias"],
      explicacao: "A conversão à esquerda é proibida quando há placa indicativa de proibição ou quando a linha central da pista é contínua, por questões de segurança.",
      icone: "seta"
    },
    {
      pergunta: "Qual é o significado da placa octogonal vermelha com a palavra 'PARE'?",
      correta: "Parada obrigatória antes de prosseguir",
      opcoes: ["Reduzir a velocidade", "Parada obrigatória antes de prosseguir", "Proibido estacionar", "Atenção para pedestre"],
      explicacao: "A placa octogonal vermelha de PARE é uma das mais importantes do trânsito. Exige parada total antes de cruzar a via, independentemente do fluxo de veículos.",
      icone: "advertencia"
    },
    {
      pergunta: "Quantas categorias de habilitação existem no Brasil?",
      correta: "5 categorias (A, B, C, D e E)",
      opcoes: ["3 categorias (A, B e C)", "4 categorias (A, B, C e D)", "5 categorias (A, B, C, D e E)", "6 categorias (A, AB, B, C, D e E)"],
      explicacao: "O CTB define 5 categorias: A (motos), B (carros), C (caminhões leves), D (ônibus) e E (veículos com reboque). Existe também a AB para ambas.",
      icone: "cnh"
    },
    {
      pergunta: "O que é o DPVAT?",
      correta: "Seguro obrigatório de danos pessoais em acidentes de trânsito",
      opcoes: ["Documento de propriedade do veículo", "Seguro obrigatório de danos pessoais em acidentes de trânsito", "Taxa de licenciamento anual", "Multa por excesso de velocidade"],
      explicacao: "O DPVAT (Danos Pessoais Causados por Veículos Automotores de Via Terrestre) é um seguro obrigatório que indeniza vítimas de acidentes de trânsito.",
      icone: "documento"
    },
    {
      pergunta: "Qual é a velocidade mínima permitida nas faixas da esquerda de rodovias?",
      correta: "A faixa da esquerda é para ultrapassagem, não há mínimo fixo",
      opcoes: ["60 km/h", "80 km/h", "A faixa da esquerda é para ultrapassagem, não há mínimo fixo", "100 km/h"],
      explicacao: "A faixa da esquerda é destinada à ultrapassagem. Veículos que a ocupam permanentemente sem ultrapassar podem ser autuados por impedir o fluxo normal.",
      icone: "velocidade"
    },
    {
      pergunta: "O que fazer ao presenciar um acidente com vítimas?",
      correta: "Acionar SAMU (192) ou Bombeiros (193) e não mover as vítimas",
      opcoes: ["Mover as vítimas imediatamente", "Ignorar e seguir viagem", "Acionar SAMU (192) ou Bombeiros (193) e não mover as vítimas", "Transportar as vítimas ao hospital no próprio carro"],
      explicacao: "Em acidentes com vítimas, acione os serviços de emergência. Mover uma vítima de trauma pode agravar lesões na coluna. Aguarde o socorro especializado.",
      icone: "perigo"
    },
    {
      pergunta: "Qual é o significado da faixa amarela pintada no meio-fio?",
      correta: "Proibição de estacionar",
      opcoes: ["Estacionamento permitido", "Proibição de estacionar", "Área de embarque e desembarque", "Parada de táxi"],
      explicacao: "Meio-fio pintado de amarelo indica que o estacionamento é proibido naquele trecho. É uma sinalização horizontal de regulamentação.",
      icone: "estacionamento"
    },
    {
      pergunta: "O que é considerado 'manobra de retorno' no trânsito?",
      correta: "Inversão do sentido de marcha do veículo",
      opcoes: ["Estacionar em local proibido", "Inversão do sentido de marcha do veículo", "Ultrapassagem em curva", "Parar no acostamento"],
      explicacao: "Manobra de retorno é quando o veículo inverte o sentido de marcha. Só é permitida onde há sinalização específica e quando não oferece perigo.",
      icone: "seta"
    },
    {
      pergunta: "Qual é a penalidade para quem dirige sob efeito de álcool?",
      correta: "Multa gravíssima, suspensão da CNH e possibilidade de prisão",
      opcoes: ["Apenas advertência", "Multa leve e 3 pontos", "Multa gravíssima, suspensão da CNH e possibilidade de prisão", "Perda definitiva da CNH"],
      explicacao: "A Lei Seca prevê multa de R$ 2.934,70 (dez vezes a multa gravíssima), suspensão da CNH por 12 meses e possibilidade de prisão em flagrante.",
      icone: "alcool"
    },
    {
      pergunta: "O que é 'faixa exclusiva' no trânsito urbano?",
      correta: "Via reservada a determinado tipo de veículo ou usuário",
      opcoes: ["Faixa mais larga da rodovia", "Via reservada a determinado tipo de veículo ou usuário", "Faixa sem limite de velocidade", "Área de ultrapassagem permitida"],
      explicacao: "Faixas exclusivas são reservadas a veículos específicos, como ônibus, táxis, bicicletas ou ônibus escolares. Trafegar por elas indevidamente é infração.",
      icone: "proibido"
    },
    {
      pergunta: "Qual é a função do freio ABS?",
      correta: "Evitar o travamento das rodas durante frenagem brusca",
      opcoes: ["Aumentar a potência do motor", "Evitar o travamento das rodas durante frenagem brusca", "Controlar a tração em subidas", "Reduzir o consumo de combustível"],
      explicacao: "O ABS (Anti-lock Braking System) impede o travamento das rodas durante freadas bruscas, mantendo a dirigibilidade e reduzindo a distância de frenagem.",
      icone: "distancia"
    },
    {
      pergunta: "Qual é o comportamento correto ao se aproximar de uma rotatória?",
      correta: "Dar preferência a quem já está circulando na rotatória",
      opcoes: ["Quem entra tem preferência", "Dar preferência a quem já está circulando na rotatória", "O veículo maior tem preferência", "Quem vem da esquerda tem preferência"],
      explicacao: "Em rotatórias, os veículos que já estão circulando têm preferência sobre os que estão entrando. Essa regra reduz colisões e agiliza o fluxo.",
      icone: "seta"
    },
    {
      pergunta: "O que é 'condutor inabilitado'?",
      correta: "Quem dirige sem CNH ou com habilitação vencida/suspensa",
      opcoes: ["Quem nunca fez aula de direção", "Quem dirige sem CNH ou com habilitação vencida/suspensa", "Quem acumulou 10 pontos na CNH", "Quem não fez renovação do seguro"],
      explicacao: "Condutor inabilitado é aquele que dirige sem a CNH, com CNH vencida ou com habilitação suspensa/cassada. É infração gravíssima com apreensão do veículo.",
      icone: "cnh"
    },
    {
      pergunta: "Qual é o principal objetivo dos radares de velocidade?",
      correta: "Coibir o excesso de velocidade e salvar vidas",
      opcoes: ["Arrecadar receita para o governo", "Coibir o excesso de velocidade e salvar vidas", "Controlar o fluxo de veículos pesados", "Fiscalizar o uso do cinto"],
      explicacao: "Radares de velocidade visam reduzir acidentes causados pelo excesso de velocidade. Estudos mostram que sua presença reduz mortes em até 20% nas vias.",
      icone: "velocidade"
    },
    {
      pergunta: "Qual a obrigação do motorista ao ver uma viatura com sirene ligada?",
      correta: "Encostar à direita e parar para dar passagem",
      opcoes: ["Acelerar para não atrasar o atendimento", "Encostar à direita e parar para dar passagem", "Fazer sinal de luz com o farol", "Continuar normalmente"],
      explicacao: "Veículos de emergência com sirene e luz de alerta ligadas têm prioridade. O motorista deve encostar à direita e parar até que o veículo passe.",
      icone: "perigo"
    },
    {
      pergunta: "O que é 'estacionamento em fila dupla'?",
      correta: "Estacionar na segunda fila, bloqueando outro veículo",
      opcoes: ["Dois carros estacionados um atrás do outro", "Estacionar na segunda fila, bloqueando outro veículo", "Estacionamento em dois andares", "Estacionar na calçada"],
      explicacao: "Estacionar em fila dupla é infração grave que bloqueia outros veículos e prejudica o fluxo. Pode resultar em remoção do veículo ao pátio.",
      icone: "estacionamento"
    },
    {
      pergunta: "O que o motorista deve fazer quando houver neblina densa?",
      correta: "Reduzir velocidade, usar farol baixo e aumentar distância",
      opcoes: ["Usar farol alto para enxergar mais longe", "Reduzir velocidade, usar farol baixo e aumentar distância", "Parar imediatamente no meio da pista", "Buzinar frequentemente para avisar outros motoristas"],
      explicacao: "Em neblina densa: reduza a velocidade, use farol baixo ou de neblina, aumente a distância de segurança e nunca use farol alto, que cria reflexo prejudicial.",
      icone: "farol"
    },
    {
      pergunta: "Qual é a obrigação do motorista em relação à revisão do veículo?",
      correta: "Manter o veículo em perfeitas condições de segurança",
      opcoes: ["Revisar apenas quando a luz do painel acender", "Manter o veículo em perfeitas condições de segurança", "Revisar somente para passar na vistoria anual", "Não há obrigação legal de revisão"],
      explicacao: "O CTB estabelece que o condutor é responsável por manter o veículo em perfeitas condições de segurança, incluindo pneus, freios, luzes e demais itens.",
      icone: "documento"
    },
    {
      pergunta: "Qual sinalização indica 'dê a preferência'?",
      correta: "Placa triangular invertida com borda vermelha",
      opcoes: ["Placa circular vermelha", "Placa triangular com borda vermelha apontando para cima", "Placa triangular invertida com borda vermelha", "Placa octogonal vermelha"],
      explicacao: "A placa triangular invertida (triângulo com ponta para baixo) com borda vermelha significa 'dê a preferência', exigindo que o motorista ceda passagem.",
      icone: "advertencia"
    },
    {
      pergunta: "Qual é a função das luzes de posição do veículo?",
      correta: "Indicar a presença e as dimensões do veículo",
      opcoes: ["Iluminar a pista à frente", "Indicar a presença e as dimensões do veículo", "Sinalizar ultrapassagem", "Avisar sobre freada"],
      explicacao: "As luzes de posição (ou de estacionamento) indicam a presença e as dimensões do veículo, sendo usadas em condições de baixa luminosidade ou quando o veículo está parado.",
      icone: "farol"
    },
    {
      pergunta: "Qual é a regra para transportar passageiros em carroceria de caminhão?",
      correta: "É proibido transportar passageiros em carroceria",
      opcoes: ["Permitido até 10 pessoas", "É proibido transportar passageiros em carroceria", "Permitido apenas em áreas rurais", "Permitido se houver grade de proteção"],
      explicacao: "O transporte de pessoas em carroceria de caminhão é proibido pelo CTB, exceto em casos específicos como trabalhadores rurais, com equipamentos de segurança adequados.",
      icone: "proibido"
    },
    {
      pergunta: "O que é o 'ponto cego' do veículo?",
      correta: "Área ao redor do veículo não visível pelos espelhos",
      opcoes: ["Mancha no para-brisa que dificulta a visão", "Área ao redor do veículo não visível pelos espelhos", "Área de estacionamento reservada", "Zona sem câmeras de monitoramento"],
      explicacao: "O ponto cego é a área lateral traseira que não aparece nos espelhos retrovisores. Verificar o ponto cego antes de mudar de faixa é obrigação do motorista.",
      icone: "distancia"
    },
    {
      pergunta: "Qual é a velocidade máxima em vias locais urbanas (ruas residenciais)?",
      correta: "30 km/h",
      opcoes: ["20 km/h", "30 km/h", "40 km/h", "50 km/h"],
      explicacao: "Vias locais (ruas residenciais) têm limite de 30 km/h. Esse limite visa proteger moradores, especialmente crianças, que circulam nessas vias.",
      icone: "velocidade"
    },
    {
      pergunta: "O que é 'dirigir na contramão'?",
      correta: "Trafegar no sentido oposto ao permitido na via",
      opcoes: ["Dirigir sem habilitação", "Trafegar no sentido oposto ao permitido na via", "Ultrapassar pelo acostamento", "Avançar o sinal vermelho"],
      explicacao: "Dirigir na contramão é trafegar no sentido contrário ao de circulação da via. É infração gravíssima com 7 pontos na CNH por ser extremamente perigoso.",
      icone: "proibido"
    },
    {
      pergunta: "Em que situação o motorista pode usar o farol alto?",
      correta: "Em vias sem iluminação e sem veículos no sentido contrário",
      opcoes: ["Sempre que quiser na cidade", "Em vias sem iluminação e sem veículos no sentido contrário", "Para pressionar o motorista à frente a sair do caminho", "Em qualquer rodovia durante o dia"],
      explicacao: "O farol alto deve ser usado em vias sem iluminação pública e sem veículos no sentido contrário. Deve ser desligado quando outro veículo se aproximar.",
      icone: "farol"
    },
    {
      pergunta: "Qual é o prazo para recorrer de uma multa de trânsito?",
      correta: "30 dias após o recebimento da notificação de penalidade",
      opcoes: ["10 dias", "15 dias", "30 dias após o recebimento da notificação de penalidade", "60 dias"],
      explicacao: "O motorista tem 30 dias a partir da notificação de penalidade para entrar com recurso na JARI (Junta Administrativa de Recursos de Infrações).",
      icone: "documento"
    },
    {
      pergunta: "O que é 'trânsito de pedestres'?",
      correta: "Circulação de pessoas a pé nas vias",
      opcoes: ["Faixa exclusiva para ciclistas", "Circulação de pessoas a pé nas vias", "Área de parada de ônibus", "Zona de entrega de mercadorias"],
      explicacao: "Trânsito de pedestres refere-se à circulação de pessoas a pé. O CTB estabelece direitos e deveres dos pedestres para garantir sua segurança nas vias.",
      icone: "pedestre"
    },
    {
      pergunta: "Qual é o equipamento obrigatório para carros com mais de 3 anos de fabricação?",
      correta: "Extintor de incêndio e triângulo de sinalização",
      opcoes: ["Apenas triângulo de sinalização", "Extintor de incêndio e triângulo de sinalização", "Colete refletivo e macaco", "Apenas extintor de incêndio"],
      explicacao: "O CTB exige extintor de incêndio e triângulo de sinalização para todos os veículos. O triângulo deve ser colocado a pelo menos 30 metros do veículo parado.",
      icone: "perigo"
    },
    {
      pergunta: "Qual é a definição de 'via de trânsito rápido'?",
      correta: "Vias sem interseções em nível e com acesso controlado",
      opcoes: ["Qualquer via com mais de 2 faixas", "Vias sem interseções em nível e com acesso controlado", "Via com limite de 80 km/h", "Rodovia com pedágio"],
      explicacao: "Vias de trânsito rápido são caracterizadas por não terem cruzamentos em nível, com acesso controlado por rampas. Exemplos: marginais e algumas avenidas expressas.",
      icone: "velocidade"
    },
    {
      pergunta: "Qual é a obrigação do motorista em relação ao uso de pneus?",
      correta: "Manter pneus calibrados e com sulcos mínimos de segurança",
      opcoes: ["Trocar os pneus a cada 2 anos independentemente do desgaste", "Manter pneus calibrados e com sulcos mínimos de segurança", "Usar pneus recauchutados sempre que possível", "Calibrar os pneus apenas no inverno"],
      explicacao: "Pneus devem ser mantidos calibrados conforme o manual do fabricante e ter sulcos com pelo menos 1,6 mm de profundidade. Pneus carecas são infração grave.",
      icone: "distancia"
    },
    {
      pergunta: "Em qual situação o motorista tem preferência sobre o pedestre?",
      correta: "O motorista nunca tem preferência sobre o pedestre em faixas sinalizadas",
      opcoes: ["Quando o semáforo está verde para o veículo", "Quando não há faixa de pedestre próxima", "O motorista nunca tem preferência sobre o pedestre em faixas sinalizadas", "Quando o pedestre está correndo"],
      explicacao: "Em faixas de pedestre sinalizadas, o pedestre sempre tem preferência, independentemente do estado do semáforo. O motorista deve aguardar a travessia completa.",
      icone: "pedestre"
    },
    {
      pergunta: "Qual é a função do odômetro no veículo?",
      correta: "Registrar a quilometragem percorrida",
      opcoes: ["Medir a pressão dos pneus", "Registrar a quilometragem percorrida", "Indicar o nível de combustível", "Controlar a temperatura do motor"],
      explicacao: "O odômetro é o instrumento que registra a distância total percorrida pelo veículo em quilômetros. É importante para controle de manutenção e revenda.",
      icone: "velocidade"
    },
    {
      pergunta: "O que significa a sinalização 'velocidade máxima 60' dentro de um círculo vermelho?",
      correta: "Proibição de exceder 60 km/h naquele trecho",
      opcoes: ["Recomendação de velocidade", "Velocidade mínima obrigatória", "Proibição de exceder 60 km/h naquele trecho", "Velocidade para ultrapassagem"],
      explicacao: "Placa circular com borda vermelha e número é de regulamentação — indica a velocidade máxima permitida naquele trecho. Ultrapassar é infração.",
      icone: "velocidade"
    },
    {
      pergunta: "Qual é a obrigação do motorista ao parar em lombada eletrônica?",
      correta: "Reduzir a velocidade conforme a sinalização",
      opcoes: ["Parar completamente antes de cruzar", "Reduzir a velocidade conforme a sinalização", "Acelerar após a lombada", "Usar o pisca-alerta ao passar"],
      explicacao: "Lombadas eletrônicas monitoram a velocidade. O motorista deve reduzir à velocidade indicada na sinalização. Passar acima do limite gera multa automática.",
      icone: "velocidade"
    },
    {
      pergunta: "Qual equipamento de segurança é obrigatório para ciclistas menores de 12 anos?",
      correta: "Capacete",
      opcoes: ["Joelheiras e cotoveleiras", "Capacete", "Colete refletivo", "Luvas de proteção"],
      explicacao: "O CTB torna obrigatório o uso de capacete para ciclistas menores de 12 anos. Para adultos, é recomendado, mas não obrigatório pela lei federal (podendo haver leis municipais).",
      icone: "capacete"
    },
    {
      pergunta: "O que é 'infração de trânsito gravíssima'?",
      correta: "A mais grave das infrações, com multa máxima e 7 pontos na CNH",
      opcoes: ["Infração que gera apenas advertência", "Infração leve com 3 pontos", "A mais grave das infrações, com multa máxima e 7 pontos na CNH", "Infração que resulta em perda permanente da CNH"],
      explicacao: "Infrações gravíssimas têm a maior multa (a partir de R$ 293,47) e 7 pontos na CNH. Exemplos: uso do celular, avançar sinal, embriaguez ao volante.",
      icone: "advertencia"
    },
    {
      pergunta: "Qual é a distância mínima de segurança para ultrapassar um ciclista?",
      correta: "1,5 metro",
      opcoes: ["0,5 metro", "1 metro", "1,5 metro", "2 metros"],
      explicacao: "O CTB estabelece distância mínima de 1,5 metro ao ultrapassar ciclistas. Em locais com limite acima de 60 km/h, recomenda-se 2 metros.",
      icone: "distancia"
    },
    {
      pergunta: "Quando é obrigatório ligar o pisca-alerta?",
      correta: "Em situações de emergência ou parada forçada",
      opcoes: ["Sempre que o motorista quiser", "Ao estacionar na cidade", "Em situações de emergência ou parada forçada", "Ao fazer qualquer curva"],
      explicacao: "O pisca-alerta (hazard) deve ser acionado apenas em situações de emergência, pane ou parada forçada. Seu uso inadequado pode confundir outros motoristas.",
      icone: "advertencia"
    },
    {
      pergunta: "O que é a 'via preferencial' em um cruzamento?",
      correta: "A via de maior fluxo que tem prioridade de passagem",
      opcoes: ["A via mais larga", "A via de maior fluxo que tem prioridade de passagem", "A via com semáforo", "A rodovia federal"],
      explicacao: "Via preferencial é aquela que tem prioridade de passagem em cruzamentos. Geralmente é identificada por placas ou sinalização específica.",
      icone: "seta"
    },
    {
      pergunta: "Qual é a penalidade por não parar no sinal PARE?",
      correta: "Infração gravíssima, 7 pontos e multa",
      opcoes: ["Infração leve, apenas advertência", "Infração média, 4 pontos", "Infração grave, 5 pontos", "Infração gravíssima, 7 pontos e multa"],
      explicacao: "Não obedecer à placa de PARE é infração gravíssima com 7 pontos na CNH e multa de R$ 293,47. A placa exige parada total.",
      icone: "advertencia"
    },
    {
      pergunta: "Qual documento deve o motorista apresentar em uma fiscalização de trânsito?",
      correta: "CNH e CRLV do veículo",
      opcoes: ["Apenas a CNH", "Apenas o CRLV", "CNH e CRLV do veículo", "CPF e comprovante de residência"],
      explicacao: "Em fiscalizações, o motorista deve apresentar a CNH (habilitação) e o CRLV (Certificado de Registro e Licenciamento de Veículo), que comprova que o veículo está regularizado.",
      icone: "documento"
    },
    {
      pergunta: "Qual é a regra para uso de buzina em área urbana?",
      correta: "Apenas para alertar sobre perigo iminente",
      opcoes: ["Pode usar à vontade durante o dia", "Apenas para alertar sobre perigo iminente", "Proibida em qualquer situação", "Permitida para cumprimentar pedestres"],
      explicacao: "A buzina deve ser usada somente em situações de perigo iminente. O uso desnecessário é infração leve. Em áreas de silêncio (hospitais, escolas), é proibida.",
      icone: "proibido"
    },
    {
      pergunta: "O que é 'tráfego de retorno' em uma rodovia?",
      correta: "Fluxo de veículos no sentido contrário ao de ida",
      opcoes: ["Retorno obrigatório em rotatória", "Fluxo de veículos no sentido contrário ao de ida", "Manutenção da rodovia com faixas invertidas", "Sinalização de obras na pista"],
      explicacao: "Tráfego de retorno é o fluxo de veículos que viaja no sentido oposto. Em rodovias de pista simples, os dois sentidos compartilham a mesma pista.",
      icone: "seta"
    },
    {
      pergunta: "Qual é a obrigação do motorista ao identificar um semáforo piscando amarelo?",
      correta: "Reduzir a velocidade e ter atenção redobrada",
      opcoes: ["Parar completamente como no sinal vermelho", "Acelerar para passar logo", "Reduzir a velocidade e ter atenção redobrada", "Ignorar, pois o semáforo está com defeito"],
      explicacao: "O sinal amarelo piscante indica atenção. O motorista deve reduzir a velocidade, verificar o cruzamento e passar com cuidado, cedendo passagem se necessário.",
      icone: "advertencia"
    },
    {
      pergunta: "O que é 'condução perigosa' no CTB?",
      correta: "Conduzir veículo de forma a gerar risco para outros",
      opcoes: ["Dirigir em alta velocidade em rodovias", "Conduzir veículo de forma a gerar risco para outros", "Usar o celular ao volante", "Estacionar em local proibido"],
      explicacao: "Condução perigosa é a prática de dirigir de forma que coloca em risco a segurança de terceiros. É infração gravíssima e pode configurar crime de trânsito.",
      icone: "perigo"
    },
    {
      pergunta: "Qual é a função do espelho retrovisor central?",
      correta: "Monitorar o tráfego atrás do veículo",
      opcoes: ["Verificar o estado dos pneus traseiros", "Monitorar o tráfego atrás do veículo", "Observar o banco traseiro", "Verificar a iluminação traseira"],
      explicacao: "O espelho retrovisor central (interno) permite ao motorista monitorar o tráfego que vem atrás. Deve ser ajustado antes de iniciar a viagem.",
      icone: "distancia"
    },
    {
      pergunta: "Qual é a cor das placas de obras e situações temporárias no trânsito?",
      correta: "Laranja",
      opcoes: ["Amarelo", "Laranja", "Vermelho", "Azul"],
      explicacao: "Placas de cor laranja são usadas em situações temporárias como obras, desvios e emergências. Indicam condições especiais que podem durar dias ou semanas.",
      icone: "advertencia"
    },
    {
      pergunta: "Em quantos anos um motorista perde o direito de dirigir por acúmulo de pontos?",
      correta: "A contagem é feita nos últimos 12 meses",
      opcoes: ["Nos últimos 6 meses", "A contagem é feita nos últimos 12 meses", "Nos últimos 24 meses", "Nos últimos 3 anos"],
      explicacao: "A pontuação da CNH é computada nos últimos 12 meses. Se o motorista acumular 20 pontos nesse período, a habilitação é suspensa.",
      icone: "cnh"
    },
    {
      pergunta: "Qual é a velocidade máxima em vias de trânsito rápido (como marginais)?",
      correta: "80 km/h",
      opcoes: ["60 km/h", "80 km/h", "100 km/h", "110 km/h"],
      explicacao: "Vias de trânsito rápido (como marginais e avenidas expressas) têm limite de 80 km/h para carros de passeio, salvo quando indicado diferente pela sinalização.",
      icone: "velocidade"
    }
  ]
};

// =====================
// BANCO DE PERGUNTAS — 100 VERDADEIRO ou FALSO
// =====================
const bancoPerguntasVF = {
  transito: [
    { pergunta: "Pedestres têm prioridade absoluta na faixa de travessia.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Sim! O CTB garante prioridade ao pedestre na faixa. O motorista deve parar antes da faixa quando há alguém aguardando ou atravessando.", icone: "pedestre" },
    { pergunta: "É permitido falar ao celular segurando o aparelho enquanto dirige.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. O uso do celular ao volante é proibido em qualquer situação, inclusive parado no semáforo. A infração é gravíssima: 7 pontos na CNH.", icone: "celular" },
    { pergunta: "O uso do cinto de segurança reduz o risco de morte em acidentes.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. O cinto reduz em até 45% o risco de morte em colisões frontais e em até 60% em capotamentos. É a medida de segurança mais eficaz.", icone: "cinto" },
    { pergunta: "No Brasil a tolerância ao álcool para motoristas é zero.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. Desde 2012, qualquer concentração de álcool detectada no ar alveolar já é infração gravíssima, independentemente de sintomas visíveis.", icone: "alcool" },
    { pergunta: "Crianças podem viajar no banco da frente do carro.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. Crianças menores de 10 anos são proibidas de viajar no banco da frente. O airbag do passageiro pode causar lesões graves em crianças pequenas.", icone: "cadeirinha" },
    { pergunta: "Ultrapassar em curvas e lombadas é permitido quando não há sinalização.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. Mesmo sem sinalização, ultrapassar em curvas, lombadas, pontes e túneis é proibido pelo CTB, pois a visibilidade é reduzida e o risco é altíssimo.", icone: "proibido-ultrapassar" },
    { pergunta: "A fadiga ao volante é considerada uma das principais causas de acidentes.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. Micro-sonos causados pela fadiga são responsáveis por muitos acidentes graves. A capacidade de reação cai drasticamente após 17h sem dormir.", icone: "sono" },
    { pergunta: "O Maio Amarelo é um movimento internacional de segurança no trânsito.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. Iniciado no Brasil em 2014, o Maio Amarelo hoje reúne mais de 50 países e é reconhecido pela ONU como movimento global de conscientização.", icone: "maioamarelo" },
    { pergunta: "O velocímetro não precisa ser monitorado em vias urbanas.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. Em vias urbanas há diferentes limites por tipo de via. Monitorar o velocímetro é essencial para não ultrapassar os limites e evitar multas e acidentes.", icone: "velocidade" },
    { pergunta: "Buzinar em excesso nas cidades é permitido para alertar pedestres.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. A buzina deve ser usada apenas para alertar sobre perigo iminente. Buzinar em excesso é infração leve.", icone: "proibido" },
    { pergunta: "Em rodovia, o uso do farol baixo durante o dia é obrigatório.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. O CTB tornou obrigatório o farol baixo nas rodovias durante o dia. Aumenta a visibilidade do veículo em até 140 metros.", icone: "farol" },
    { pergunta: "Placas de advertência têm formato triangular com borda vermelha.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. O formato triangular com borda vermelha identifica internacionalmente as placas de advertência, que alertam sobre riscos à frente.", icone: "advertencia" },
    { pergunta: "A linha amarela contínua na pista permite ultrapassagem quando a via estiver vazia.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. A linha contínua proíbe ultrapassagem independentemente das condições de tráfego. A proibição existe por razão de geometria da via, não de fluxo.", icone: "proibido-ultrapassar" },
    { pergunta: "Motorista pode estacionar a menos de 5 metros antes de esquina.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. O CTB proíbe estacionar a menos de 5 metros de esquinas. A infração é grave (4 pontos) pois prejudica a visibilidade.", icone: "proibido" },
    { pergunta: "Passageiro sem cinto no banco traseiro pode ser multado.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. A responsabilidade pelo uso do cinto é do próprio passageiro (se maior de idade) e do motorista, que pode ser multado se alguém no veículo não estiver usando.", icone: "cinto" },
    { pergunta: "Motociclistas não precisam usar capacete se estiverem em baixa velocidade.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. O capacete é obrigatório em qualquer velocidade para motoristas e passageiros de motocicleta. A maioria dos acidentes fatais em motos ocorre a baixa velocidade.", icone: "capacete" },
    { pergunta: "É proibido dirigir com menos de 6 pontos na CNH.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. A CNH é suspensa quando o motorista acumula 20 pontos (em 12 meses). Não existe proibição por ter menos de 6 pontos.", icone: "cnh" },
    { pergunta: "O registro do veículo deve ser renovado anualmente com o licenciamento.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. O CRLV deve ser renovado todo ano com o pagamento do licenciamento. Circular sem ele é infração grave.", icone: "documento" },
    { pergunta: "Linha tracejada no centro da pista indica que a ultrapassagem é permitida com cuidado.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. Linha tracejada significa que a ultrapassagem é permitida quando há segurança — visibilidade adequada, sem veículos em sentido contrário próximos.", icone: "proibido-ultrapassar" },
    { pergunta: "Em cruzamento com sinalização de pare, o motorista pode avançar sem parar se não houver trânsito.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. A placa de PARE exige parada total obrigatória, independentemente do fluxo. O motorista deve parar, verificar e só então avançar.", icone: "advertencia" },
    { pergunta: "O uso de luz alta é permitido em rodovias quando não há veículos no sentido contrário.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. O farol alto ilumina mais longe, mas deve ser desligado ao encontrar ou ultrapassar outro veículo, pois ofusca o motorista.", icone: "farol" },
    { pergunta: "Abaixo de 21 anos, a CNH tem validade de 5 anos.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. A validade da CNH depende da faixa etária: até 50 anos = 10 anos; de 50 a 70 = 5 anos; acima de 70 = 3 anos. Não há regra especial abaixo de 21.", icone: "cnh" },
    { pergunta: "A placa de pare exige parada total antes de cruzar a via.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. PARE significa parada completa com velocidade zero. Desacelerar sem parar totalmente é infração gravíssima.", icone: "advertencia" },
    { pergunta: "Ultrapassar pelo acostamento é permitido em qualquer rodovia.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. Ultrapassar pelo acostamento é proibido e perigoso. O acostamento existe para paradas de emergência, não para ultrapassagem.", icone: "proibido" },
    { pergunta: "Cadeirinha infantil deve ser usada em veículos de passeio para crianças pequenas.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. O uso de assento de retenção infantil é obrigatório e reduz em até 71% o risco de morte em acidentes para crianças pequenas.", icone: "cadeirinha" },
    { pergunta: "É obrigatório parar completamente no sinal amarelo do semáforo.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. O sinal amarelo indica que o verde está terminando e exige parada imediata. Avançar no amarelo é infração grave.", icone: "advertencia" },
    { pergunta: "Beber uma lata de cerveja não afeta a capacidade de dirigir.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. Mesmo uma pequena quantidade de álcool afeta reflexos, percepção e tomada de decisões. A tolerância zero no Brasil proíbe qualquer consumo.", icone: "alcool" },
    { pergunta: "Ciclistas devem usar a ciclovia quando disponível.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. Ciclovias são vias exclusivas para bicicletas e devem ser priorizadas pelos ciclistas para maior segurança.", icone: "pedestre" },
    { pergunta: "É permitido dirigir sem a CNH.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. Dirigir sem CNH é infração gravíssima, com multa de R$ 880,41 e apreensão do veículo.", icone: "cnh" },
    { pergunta: "O farol alto deve ser usado à noite em vias não iluminadas.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. À noite, em vias sem iluminação, o farol alto é obrigatório para aumentar a visibilidade.", icone: "farol" },
    { pergunta: "É proibido transportar crianças no colo do passageiro.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. Transportar criança no colo é extremamente perigoso e é infração gravíssima.", icone: "cadeirinha" },
    { pergunta: "A velocidade máxima em estradas federais para carros é 110 km/h.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. Em estradas federais de pista simples, o limite é 110 km/h para carros de passeio, quando sinalizado.", icone: "velocidade" },
    { pergunta: "É obrigatório sinalizar com a mão ao mudar de direção.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. A sinalização com a mão é opcional, mas o uso da seta (pisca) é obrigatório antes de qualquer mudança de direção.", icone: "seta" },
    { pergunta: "O trânsito é a principal causa de morte no Brasil.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. Embora seja uma das principais causas externas, as doenças cardiovasculares são a principal causa de morte no país.", icone: "perigo" },
    { pergunta: "É permitido estacionar na calçada.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. Estacionar na calçada é proibido e infração média, pois prejudica a circulação de pedestres.", icone: "estacionamento" },
    { pergunta: "O ABS impede que as rodas travem durante uma frenagem brusca.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. O sistema ABS (Anti-lock Braking System) evita o travamento das rodas, mantendo a dirigibilidade durante freadas de emergência.", icone: "distancia" },
    { pergunta: "Em rotatórias, os veículos que entram têm preferência sobre os que já estão circulando.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. Quem já está circulando na rotatória tem preferência. Quem entra deve aguardar e ceder passagem.", icone: "seta" },
    { pergunta: "O pisca-alerta pode ser usado para agradecer quando outro motorista cede passagem.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. O pisca-alerta destina-se exclusivamente a situações de emergência ou parada forçada. Usá-lo como cortesia pode confundir outros motoristas.", icone: "advertencia" },
    { pergunta: "Distrair-se por 2 segundos a 90 km/h equivale a percorrer 50 metros sem enxergar.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. A 90 km/h, o carro percorre 25 metros por segundo. Em 2 segundos de distração, são 50 metros percorridos 'às cegas'.", icone: "celular" },
    { pergunta: "Motociclistas podem trafegar entre faixas de veículos parados.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. A prática conhecida como 'costurar' é proibida pelo CTB. O motociclista deve respeitar as faixas como qualquer outro veículo.", icone: "proibido" },
    { pergunta: "O farol de neblina deve ser usado apenas em situações de neblina ou chuva intensa.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. O farol de neblina é destinado a condições climáticas adversas. Usá-lo em tempo bom pode ofuscar outros motoristas, sendo considerado infração.", icone: "farol" },
    { pergunta: "Dirigir somente com as luzes de posição ligadas à noite é suficiente.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. À noite, é obrigatório o uso de faróis (baixo ou alto). As luzes de posição não iluminam a pista e não são suficientes para a segurança.", icone: "farol" },
    { pergunta: "Veículos de emergência com sirene ligada têm prioridade de passagem.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. O CTB estabelece que veículos de emergência (ambulância, bombeiros, polícia) com dispositivos luminosos e sonoros ativados têm prioridade absoluta.", icone: "perigo" },
    { pergunta: "É permitido estacionar em frente a entradas de garagens.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. Estacionar na frente de garagens é proibido e infração média, pois impede a livre circulação dos veículos que utilizam o local.", icone: "estacionamento" },
    { pergunta: "O uso de capacete integral oferece mais proteção ao motociclista.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. O capacete integral cobre toda a cabeça e rosto, oferecendo proteção superior ao aberto, especialmente em acidentes com impacto frontal.", icone: "capacete" },
    { pergunta: "Apenas o motorista precisa usar cinto; passageiros adultos podem escolher.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. O cinto é obrigatório para todos os ocupantes, em todos os bancos. O motorista é responsável por garantir que todos estejam cintados.", icone: "cinto" },
    { pergunta: "A sonolência ao volante tem efeito semelhante ao da embriaguez na condução.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. Estudos mostram que 18 horas sem dormir têm efeito similar a 0,5 g/L de álcool no sangue na capacidade de dirigir.", icone: "sono" },
    { pergunta: "É permitido ultrapassar veículos em pontes.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. Ultrapassar em pontes é proibido pelo CTB por razões de segurança — a pista é estreita e não há espaço para manobras de emergência.", icone: "proibido-ultrapassar" },
    { pergunta: "Em condição de neblina densa, deve-se usar o farol alto.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. Em neblina, o farol alto cria reflexo nas partículas de água, piorando a visibilidade. Deve-se usar o farol baixo ou o de neblina.", icone: "farol" },
    { pergunta: "A faixa da esquerda em rodovias é destinada apenas à ultrapassagem.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. O CTB determina que a faixa da esquerda é para ultrapassagem. Circular nela sem ultrapassar é proibido e sujeito a multa.", icone: "velocidade" },
    { pergunta: "Pneus carecas aumentam o risco de acidentes por perda de aderência.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. Pneus sem sulcos não conseguem drenar a água corretamente, aumentando o risco de hidroplanagem e perda de controle. É infração grave.", icone: "distancia" },
    { pergunta: "Um veículo com revisão em dia tem garantia de não ser multado.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. A revisão cuida da manutenção mecânica, mas multas dependem do comportamento do condutor no trânsito.", icone: "documento" },
    { pergunta: "Usar óculos escuros à noite ao dirigir é perigoso.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. Óculos escuros reduzem a quantidade de luz que chega aos olhos, prejudicando gravemente a visão noturna e aumentando o risco de acidentes.", icone: "perigo" },
    { pergunta: "Em caso de pane, o motorista deve parar no meio da pista e ligar o pisca.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. Em caso de pane, o motorista deve tentar encostar o veículo no acostamento, colocar o triângulo e usar o pisca-alerta para alertar outros condutores.", icone: "advertencia" },
    { pergunta: "O uso de cinto reduz a gravidade de lesões em capotamentos.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. Em capotamentos, o cinto mantém o ocupante preso ao banco, evitando que seja arremessado. Reduz em até 60% o risco de morte nessas situações.", icone: "cinto" },
    { pergunta: "Condutores com CNH vencida há menos de 30 dias podem continuar dirigindo.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. CNH vencida, independentemente do prazo, já configura infração. O motorista deve providenciar a renovação antes de voltar a dirigir.", icone: "cnh" },
    { pergunta: "Capacetes para motociclistas devem ter o selo do INMETRO.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. O CTB exige que o capacete tenha certificação do INMETRO, garantindo que o produto passou por testes de segurança e oferece proteção adequada.", icone: "capacete" },
    { pergunta: "A distância de frenagem aumenta conforme a velocidade do veículo.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. A distância de frenagem aumenta de forma quadrática com a velocidade. Dobrar a velocidade quadruplica a distância necessária para parar.", icone: "distancia" },
    { pergunta: "Pode-se parar em faixas amarelas do meio-fio por menos de 5 minutos.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. Meio-fio amarelo indica proibição de estacionar e de parar. Mesmo por tempo curto, o veículo não pode ficar nessa área.", icone: "estacionamento" },
    { pergunta: "O uso de retrovisores é obrigatório para todos os veículos.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. O CTB exige que todos os veículos tenham espelhos retrovisores em boas condições. Dirigir sem eles é infração.", icone: "distancia" },
    { pergunta: "É proibido fumar dentro do veículo enquanto transporta menores de 18 anos.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. A Lei 9.294/96 proíbe fumar em locais fechados frequentados por menores. Fumar em veículo com criança é infração e pode configurar dano à saúde.", icone: "proibido" },
    { pergunta: "Cruzar o sinal vermelho às 3h da manhã é permitido quando não há trânsito.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. Avançar sinal vermelho é infração gravíssima em qualquer horário ou condição de tráfego. O CTB não prevê exceções para essa regra.", icone: "advertencia" },
    { pergunta: "A velocidade máxima em vias locais (residenciais) é 30 km/h.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. Vias locais têm limite de 30 km/h. Esse limite protege moradores e pedestres que circulam nessas ruas.", icone: "velocidade" },
    { pergunta: "Motoristas com deficiência visual podem obter a CNH.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. A deficiência visual severa impede a obtenção da CNH. Porém, deficiências físicas em membros não impedem — o veículo pode ser adaptado.", icone: "cnh" },
    { pergunta: "Embreagem pisada em descidas ajuda a economizar combustível.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. Descer com a embreagem pisada (ponto morto) é perigoso pois tira o controle do veículo. Usar a freio-motor (marcha reduzida) é mais seguro.", icone: "perigo" },
    { pergunta: "Participar de 'racha' é crime previsto no CTB.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. Disputar corrida não autorizada (racha) é crime com pena de 6 meses a 3 anos de prisão e apreensão do veículo.", icone: "velocidade" },
    { pergunta: "Em vias com múltiplas faixas, a conversão à direita deve ser feita pela faixa mais à direita.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. Para converter à direita, o motorista deve estar na faixa mais à direita da via. Isso organiza o trânsito e evita colisões.", icone: "seta" },
    { pergunta: "Câmeras de radar multam apenas veículos acima do limite em 50%.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. Os radares autuam qualquer velocidade acima do limite estabelecido. Não há tolerância percentual obrigatória por lei — cada órgão define sua margem.", icone: "velocidade" },
    { pergunta: "Motoristas com mais de 70 anos devem renovar a CNH a cada 3 anos.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. Acima de 70 anos, a CNH tem validade reduzida para 3 anos, exigindo avaliação médica e psicológica mais frequente.", icone: "cnh" },
    { pergunta: "É obrigatório o uso de colete refletivo ao parar o veículo na rodovia.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. O CTB não obriga o uso de colete refletivo para motoristas de carros de passeio, mas é altamente recomendado. Para motociclistas, pode ser exigido em certas condições.", icone: "perigo" },
    { pergunta: "Condutores de ônibus (categoria D) precisam fazer exame toxicológico periódico.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. Motoristas das categorias C, D e E são obrigados a realizar exame toxicológico a cada 2,5 anos para renovação da habilitação.", icone: "alcool" },
    { pergunta: "Bicicletas são consideradas veículos pelo CTB e devem obedecer ao semáforo.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. O CTB define bicicleta como veículo de propulsão humana. Ciclistas devem respeitar toda a sinalização de trânsito, incluindo semáforos.", icone: "pedestre" },
    { pergunta: "Motorista pode recusar o teste do bafômetro sem consequências legais.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. Recusar o bafômetro é infração gravíssima e tem as mesmas penalidades de dirigir embriagado: multa, suspensão da CNH e possibilidade de prisão.", icone: "alcool" },
    { pergunta: "O limite de pontos na CNH antes da suspensão é 20 pontos em 12 meses.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. O motorista que acumular 20 pontos nos últimos 12 meses tem a CNH suspensa. Para infratores reincidentes, o limite pode ser menor.", icone: "cnh" },
    { pergunta: "Veículos elétricos não precisam seguir as leis de trânsito por não poluírem.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. Veículos elétricos são sujeitos às mesmas leis de trânsito que quaisquer outros. O tipo de motorização não altera as obrigações do condutor.", icone: "proibido" },
    { pergunta: "É permitido estacionar em frente a hidrantes de incêndio.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. Estacionar em frente a hidrantes é proibido pois pode impedir o acesso do Corpo de Bombeiros em casos de incêndio, colocando vidas em risco.", icone: "estacionamento" },
    { pergunta: "O uso de fones de ouvido enquanto dirige é proibido.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. O CTB proíbe o uso de fones de ouvido ao volante pois compromete a capacidade do motorista de ouvir buzinas, sirenes e outros alertas sonoros.", icone: "celular" },
    { pergunta: "Em chuva intensa, recomenda-se dobrar a distância de segurança.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. Em pista molhada, a distância de frenagem aumenta significativamente. Dobrar a distância de segurança é medida de precaução essencial.", icone: "distancia" },
    { pergunta: "Motociclistas têm o mesmo limite de velocidade que carros em rodovias.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. Motocicletas têm limite de 100 km/h em rodovias federais, enquanto carros de passeio podem chegar a 110 km/h em pistas simples.", icone: "velocidade" },
    { pergunta: "É obrigatório desligar o motor ao abastecer o veículo.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. Abastecer com o motor ligado representa risco de incêndio por faísca elétrica ou temperatura elevada. É obrigação de segurança nos postos.", icone: "perigo" },
    { pergunta: "O condutor pode ser responsabilizado por acidente causado por carga mal acondicionada.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. O CTB responsabiliza o condutor por garantir que a carga esteja adequadamente acondicionada. Carga mal fixada que cause acidente gera responsabilidade civil e criminal.", icone: "documento" },
    { pergunta: "Adolescentes de 17 anos podem dirigir acompanhados dos pais.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. A idade mínima para dirigir é 18 anos. Menores de 18 só podem dirigir durante as aulas práticas do CFC (Centro de Formação de Condutores).", icone: "cnh" },
    { pergunta: "A distância de segurança entre veículos deve ser mantida apenas em rodovias.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. A distância de segurança deve ser mantida em qualquer tipo de via. Em vias urbanas, a velocidade menor reduz o espaço necessário, mas ele continua sendo obrigatório.", icone: "distancia" },
    { pergunta: "O Código de Trânsito Brasileiro foi instituído em 1997.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. O CTB (Lei 9.503) foi sancionado em 23 de setembro de 1997 e entrou em vigor em 22 de janeiro de 1998, substituindo o antigo Código Nacional de Trânsito.", icone: "documento" },
    { pergunta: "É permitido dirigir de chinelo.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. Dirigir de chinelo (ou descalço) é proibido pelo CTB, pois compromete o controle adequado dos pedais, especialmente em situações de emergência.", icone: "proibido" },
    { pergunta: "Em caso de acidente com vítimas, é crime deixar o local sem prestar socorro.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. Deixar o local de acidente com vítimas sem prestar socorro (ou chamar ajuda) é crime previsto no CTB, com pena de 6 meses a 1 ano de prisão.", icone: "perigo" },
    { pergunta: "Veículos pesados têm o mesmo limite de velocidade que carros de passeio.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. Caminhões e ônibus têm limite de 90 km/h em rodovias de pista simples e 100 km/h em pistas duplas, menor que o limite para carros.", icone: "velocidade" },
    { pergunta: "Respeitar os limites de velocidade reduz o risco de acidentes fatais.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. Cada 1% de aumento na velocidade média eleva em 4% o risco de acidentes fatais. Reduzir de 65 para 60 km/h diminui o risco de morte em 20%.", icone: "velocidade" },
    { pergunta: "Trafegar com veículo com pneu furado na rodovia é permitido em emergência.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. Trafegar com pneu furado é extremamente perigoso e proibido. Em caso de furo, o motorista deve reduzir a velocidade gradualmente e encostar no acostamento.", icone: "distancia" },
    { pergunta: "A sinalização horizontal (pintada no asfalto) tem a mesma validade legal que as placas.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. A sinalização horizontal (faixas, setas, marcações no chão) tem plena validade legal e deve ser obedecida como as placas verticais.", icone: "advertencia" },
    { pergunta: "Usar óculos com lentes adequadas não dispensa o exame de vista para a CNH.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. O exame de acuidade visual é obrigatório para obtenção e renovação da CNH. Usar óculos corretivos é permitido, mas a aprovação no exame é necessária.", icone: "cnh" },
    { pergunta: "O pisca-alerta pode substituir o uso da seta para mudar de faixa.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. O pisca-alerta aciona os quatro piscas simultaneamente, não indicando direção. Para mudança de faixa, deve-se usar a seta (indicador de direção) correspondente.", icone: "seta" },
    { pergunta: "Transportar objetos que obstruam a visão do motorista é proibido.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. O CTB proíbe transportar objetos que prejudiquem a visibilidade do motorista ou interfiram no controle do veículo. A segurança no trânsito depende da visão plena.", icone: "proibido" },
    { pergunta: "Em ultrapassagem, o veículo ultrapassado deve acelerar.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. O CTB determina que o veículo ultrapassado deve manter sua velocidade ou reduzi-la, facilitando a manobra do veículo que ultrapassa.", icone: "proibido-ultrapassar" },
    { pergunta: "Faróis de LED são permitidos em veículos de passeio no Brasil.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. Faróis de LED são legalizados para veículos de passeio desde que atendam às normas do CONTRAN e do INMETRO, não ofuscando outros motoristas.", icone: "farol" },
    { pergunta: "O motorista pode ser multado pela infrações de seus passageiros.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. O condutor é responsável por garantir que todos os passageiros usem cinto de segurança e que crianças estejam nos assentos corretos. Caso contrário, é multado.", icone: "cinto" },
    { pergunta: "Reduzir a velocidade aumenta o tempo disponível para reagir a imprevistos.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. Quanto menor a velocidade, maior o tempo de reação disponível. A 30 km/h o motorista tem mais que o dobro do tempo para agir em comparação a 60 km/h.", icone: "velocidade" },
    { pergunta: "A sinalização vertical tem prioridade sobre a horizontal em caso de conflito.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. Em caso de conflito entre sinalizações, a ordem de prioridade é: agentes de trânsito, sinalização semafórica, vertical e horizontal.", icone: "advertencia" },
    { pergunta: "Veículos parados à noite no acostamento não precisam de sinalização adicional.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. Veículos parados à noite no acostamento devem manter as luzes de posição ligadas e posicionar o triângulo a pelo menos 30 metros para alertar outros motoristas.", icone: "farol" },
    { pergunta: "O exame médico é obrigatório para obtenção e renovação da CNH.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. O exame médico avalia condições de saúde que possam afetar a capacidade de dirigir, como visão, audição e condições neurológicas. É etapa obrigatória.", icone: "cnh" }
  ]
};

// =====================
// MAPA DE ÍCONES SVG INLINE (FontAwesome + SVG custom para placas)
// =====================
const iconesSVG = {
  "velocidade": `<i class="fas fa-tachometer-alt icone-placa"></i>`,
  "pedestre":   `<i class="fas fa-walking icone-placa"></i>`,
  "perigo":     `<i class="fas fa-exclamation-triangle icone-placa"></i>`,
  "maioamarelo":`<i class="fas fa-sun icone-placa"></i>`,
  "alcool":     `<i class="fas fa-wine-glass-alt icone-placa" style="text-decoration:line-through;"></i>`,
  "cinto":      `<i class="fas fa-user-shield icone-placa"></i>`,
  "cadeirinha": `<i class="fas fa-baby icone-placa"></i>`,
  "proibido-ultrapassar": `<i class="fas fa-ban icone-placa"></i>`,
  "celular":    `<i class="fas fa-mobile-alt icone-placa"></i>`,
  "zona-escolar":`<i class="fas fa-school icone-placa"></i>`,
  "distancia":  `<i class="fas fa-ruler-horizontal icone-placa"></i>`,
  "sono":       `<i class="fas fa-bed icone-placa"></i>`,
  "cnh":        `<i class="fas fa-id-card icone-placa"></i>`,
  "seta":       `<i class="fas fa-arrow-right icone-placa"></i>`,
  "estacionamento":`<i class="fas fa-parking icone-placa"></i>`,
  "farol":      `<i class="fas fa-lightbulb icone-placa"></i>`,
  "advertencia":`<svg width="32" height="28" viewBox="0 0 64 56" fill="none" class="icone-placa-svg"><polygon points="32,4 60,52 4,52" stroke="#ffcc00" stroke-width="4" fill="none"/><text x="32" y="44" text-anchor="middle" font-size="26" font-weight="bold" fill="#ffcc00">!</text></svg>`,
  "proibido":   `<svg width="30" height="30" viewBox="0 0 64 64" fill="none" class="icone-placa-svg"><circle cx="32" cy="32" r="26" stroke="#e53935" stroke-width="4" fill="none"/><line x1="14" y1="50" x2="50" y2="14" stroke="#e53935" stroke-width="4"/></svg>`,
  "capacete":   `<i class="fas fa-hard-hat icone-placa"></i>`,
  "documento":  `<i class="fas fa-file-alt icone-placa"></i>`,
};

// =====================
// BANCO DE DADOS (localStorage)
// =====================
function salvarParticipante(nome, curso, pontuacao, total) {
  const participantes = JSON.parse(localStorage.getItem('maioaparticipantes') || '[]');
  participantes.push({
    nome, curso, pontuacao, total,
    percentual: Math.round((pontuacao / total) * 100),
    data: new Date().toLocaleDateString('pt-BR'),
    hora: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
  });
  localStorage.setItem('maioaparticipantes', JSON.stringify(participantes));
}

function obterParticipantes() {
  return JSON.parse(localStorage.getItem('maioaparticipantes') || '[]');
}

// =====================
// TELAS
// =====================
function ocultarTelas() {
  document.querySelectorAll('.tela').forEach(t => t.classList.add('oculto'));
}

function mostrarCadastro() {
  ocultarTelas();
  document.getElementById('tela-cadastro').classList.remove('oculto');
}

function mostrarHistorico() {
  ocultarTelas();
  const lista = document.getElementById('lista-historico');
  const participantes = obterParticipantes();

  if (participantes.length === 0) {
    lista.innerHTML = '<li class="historico-vazio">Nenhuma tentativa registrada ainda.</li>';
    document.getElementById('tela-historico').classList.remove('oculto');
    return;
  }

  const agrupado = {};
  participantes.forEach(p => {
    const chave = `${p.nome}||${p.curso}`;
    if (!agrupado[chave]) agrupado[chave] = [];
    agrupado[chave].push(p);
  });

  lista.innerHTML = Object.entries(agrupado).map(([chave, tentativas]) => {
    const [nome, curso] = chave.split('||');
    const melhor = Math.max(...tentativas.map(t => t.percentual));
    const media = Math.round(tentativas.reduce((s, t) => s + t.percentual, 0) / tentativas.length);

    const linhasTentativas = tentativas.map((t, i) =>
      `<div class="tentativa-linha">
        <span class="tent-num">#${i + 1}</span>
        <span class="tent-score">${t.pontuacao}/${t.total} — <strong>${t.percentual}%</strong></span>
        <span class="tent-data">${t.data} ${t.hora}</span>
      </div>`
    ).join('');

    return `<li class="historico-card">
      <div class="historico-header">
        <strong>${nome}</strong>
        <span class="historico-curso">${curso}</span>
      </div>
      <div class="historico-stats">
        <div class="hstat"><span class="hstat-label">Tentativas</span><span class="hstat-val">${tentativas.length}</span></div>
        <div class="hstat"><span class="hstat-label">Melhor</span><span class="hstat-val melhor">${melhor}%</span></div>
        <div class="hstat"><span class="hstat-label">Média</span><span class="hstat-val">${media}%</span></div>
      </div>
      <div class="tentativas-lista">${linhasTentativas}</div>
    </li>`;
  }).join('');

  document.getElementById('tela-historico').classList.remove('oculto');
}

// =====================
// CURIOSIDADES INTERATIVAS
// =====================
const curiosidades = [
  { icone: "🚦", titulo: "Primeiro sinal de trânsito", texto: "O primeiro sinal de trânsito do mundo foi instalado em Londres, em 1868. Era operado manualmente por um policial e tinha apenas luzes vermelha e verde." },
  { icone: "📊", titulo: "Taxa de acidentes no Brasil", texto: "O Brasil registra cerca de 35 mortes por dia no trânsito, sendo uma das maiores taxas do mundo. O excesso de velocidade é a principal causa." },
  { icone: "📅", titulo: "Origem do Maio Amarelo", texto: "O Maio Amarelo começou no Brasil em 2014, inspirado em campanhas internacionais. A cor amarela simboliza atenção, como no semáforo." },
  { icone: "🛣️", titulo: "Maior rodovia do mundo", texto: "A Rodovia Trans-Canadá é a maior rodovia do mundo, com 7.821 km de extensão, conectando o Atlântico ao Pacífico." },
  { icone: "🚴", titulo: "Primeira bicicleta", texto: "A primeira bicicleta moderna foi inventada em 1817 por Karl Drais, na Alemanha. Era chamada de 'máquina de correr' e não tinha pedais." },
  { icone: "🛑", titulo: "Sinal de pare", texto: "O sinal de 'pare' octogonal foi padronizado nos EUA em 1954. Antes, havia sinais quadrados e redondos." },
  { icone: "🌍", titulo: "País com menos acidentes", texto: "A Suécia tem uma das menores taxas de acidentes fatais do mundo, graças a políticas rigorosas de segurança no trânsito." },
  { icone: "⏱️", titulo: "Tempo de reação", texto: "O tempo médio de reação de um motorista é de 1,5 segundos. A 100 km/h, isso equivale a percorrer 42 metros antes de frear." },
  { icone: "🎗️", titulo: "Cinto de segurança", texto: "O cinto de três pontos foi inventado pela Volvo em 1959. A empresa liberou a patente gratuitamente para todas as outras fabricantes por considerar a vida mais importante que o lucro." },
  { icone: "🎫", titulo: "Primeira multa por excesso", texto: "A primeira multa de velocidade da história foi aplicada em 1896, na Inglaterra. O motorista estava a 13 km/h, quando o limite era de apenas 3 km/h." },
  { icone: "🦓", titulo: "Por que 'zebra'?", texto: "A primeira faixa de pedestres listrada foi instalada no Reino Unido em 1951. Antes disso, as travessias eram marcadas por pinos de metal que os motoristas mal conseguiam enxergar." },
  { icone: "🍺", titulo: "Lei Seca pioneira", texto: "A Noruega foi o primeiro país do mundo a implementar uma lei proibindo dirigir sob o efeito de álcool, ainda em 1936." },
  { icone: "🎈", titulo: "O primeiro Airbag", texto: "Embora patenteado nos anos 50, o airbag só se tornou comum em carros de passeio na década de 80. Ele infla em cerca de 30 milissegundos — mais rápido que um piscar de olhos." },
  { icone: "⏳", titulo: "O maior congestionamento", texto: "O recorde mundial de congestionamento aconteceu na China, em 2010. A fila durou 12 dias e se estendeu por mais de 100 km na Rodovia Pequim-Tibet." },
  { icone: "🔄", titulo: "País das rotatórias", texto: "A França é o país com o maior número de rotatórias no mundo (mais de 30 mil). Elas são consideradas mais seguras que cruzamentos comuns, pois reduzem colisões graves." },
  { icone: "🇬🇧", titulo: "Mão inglesa", texto: "Cavaleiros andavam pelo lado esquerdo para manter a mão direita (da espada) livre. Esse costume virou lei na Inglaterra e em suas colônias, criando a 'mão inglesa'." },
  { icone: "🛡️", titulo: "Eficácia do capacete", texto: "O uso correto do capacete pode reduzir em até 40% o risco de morte em acidentes de moto e em até 70% o risco de lesões graves na cabeça." },
  { icone: "🤳", titulo: "Celular e direção", texto: "Usar o celular ao volante aumenta em até 400% o risco de acidentes. É um nível de distração comparável a dirigir embriagado." },
  { icone: "🚑", titulo: "Primeira ambulância", texto: "A primeira ambulância motorizada foi criada em 1899, na Alemanha. Antes disso, os feridos eram transportados em carroças." },
  { icone: "🚗", titulo: "Carro mais vendido", texto: "O Volkswagen Fusca foi o carro mais vendido do mundo, com mais de 21 milhões de unidades entre 1938 e 2003." }
];

let curiosidadeAtual = 0;

function mostrarCuriosidade() {
  ocultarTelas();
  curiosidadeAtual = 0;
  renderizarCuriosidade();
  document.getElementById('tela-curiosidade').classList.remove('oculto');
}

function renderizarCuriosidade() {
  const c = curiosidades[curiosidadeAtual];
  document.getElementById('curiosidade-icone').textContent = c.icone;
  document.getElementById('curiosidade-titulo').textContent = c.titulo;
  document.getElementById('curiosidade-texto').textContent = c.texto;
  document.getElementById('curiosidade-contador').textContent = `${curiosidadeAtual + 1} de ${curiosidades.length}`;

  const dots = document.getElementById('curiosidade-dots');
  dots.innerHTML = curiosidades.map((_, i) =>
    `<span class="dot ${i === curiosidadeAtual ? 'dot-ativo' : ''}" onclick="irParaCuriosidade(${i})"></span>`
  ).join('');
}

function irParaCuriosidade(idx) {
  curiosidadeAtual = idx;
  const card = document.getElementById('curiosidade-card');
  card.classList.remove('curiosidade-anim');
  void card.offsetWidth;
  card.classList.add('curiosidade-anim');
  renderizarCuriosidade();
}

function curiosidadeAnterior() {
  curiosidadeAtual = (curiosidadeAtual - 1 + curiosidades.length) % curiosidades.length;
  irParaCuriosidade(curiosidadeAtual);
}

function curiosidadeProxima() {
  curiosidadeAtual = (curiosidadeAtual + 1) % curiosidades.length;
  irParaCuriosidade(curiosidadeAtual);
}

function voltarInicio() {
  ocultarTelas();
  document.getElementById('tela-inicial').classList.remove('oculto');
}

// =====================
// INICIAR QUIZ
// =====================
function iniciarComCadastro() {
  const nome = document.getElementById('nome').value.trim();
  const curso = document.getElementById('curso').value.trim();

  if (!nome || !curso) {
    exibirAlerta('Preencha todos os campos para continuar!');
    return;
  }

  nomeUsuario = nome;
  cursoUsuario = curso;

  ocultarTelas();
  document.getElementById('tela-tipo-pergunta').classList.remove('oculto');
}

function iniciarQuiz() {
  tipoPergunta = document.getElementById('tipo-pergunta').value;
  const banco = tipoPergunta === 'verdadeiro-falso' ? bancoPerguntasVF.transito : bancoPerguntas.transito;

  perguntas = embaralhar([...banco]).slice(0, 10);
  perguntaAtual = 0;
  pontuacao = 0;
  pulosRestantes = 3;
  respondeuAtual = false;

  ocultarTelas();
  document.getElementById('tela-quiz').classList.remove('oculto');
  document.getElementById('usuario-info').innerText = `${nomeUsuario} — ${cursoUsuario}`;
  atualizarBotaoPular();
  mostrarPergunta();
}

function embaralhar(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// =====================
// LÓGICA DO QUIZ
// =====================
function mostrarPergunta() {
  respondeuAtual = false;
  atualizarBotaoPular();
  atualizarProgresso();

  const p = perguntas[perguntaAtual];

  // Ícone visual da pergunta
  const iconeHtml = iconesSVG[p.icone] || '';
  const divIconePergunta = document.getElementById('icone-pergunta');
  if (divIconePergunta) divIconePergunta.innerHTML = iconeHtml;

  // Esconder feedback anterior
  const feedback = document.getElementById('feedback-explicacao');
  if (feedback) feedback.classList.add('oculto');

  const divPergunta = document.getElementById('pergunta');
  divPergunta.classList.remove('fade-in');
  void divPergunta.offsetWidth;
  divPergunta.classList.add('fade-in');
  divPergunta.innerText = p.pergunta;

  const opcoes = document.getElementById('opcoes');
  opcoes.innerHTML = '';
  embaralhar([...p.opcoes]).forEach(opcao => {
    const btn = document.createElement('button');
    btn.innerText = opcao;
    btn.setAttribute('aria-label', `Resposta: ${opcao}`);
    btn.onclick = () => verificarResposta(btn, opcao, p.correta, p.explicacao);
    opcoes.appendChild(btn);
  });
}

function verificarResposta(btn, resposta, correta, explicacao) {
  respondeuAtual = true;
  atualizarBotaoPular();

  const acertou = resposta === correta;

  document.querySelectorAll('#opcoes button').forEach(b => {
    b.disabled = true;
    if (b.innerText === correta) {
      b.classList.add('correta');
      b.innerHTML = `✅ ${b.innerText}`;
      b.setAttribute('aria-label', `Resposta correta: ${correta}`);
    }
  });

  if (!acertou) {
    btn.classList.remove('correta');
    btn.classList.add('errada');
    btn.innerHTML = `❌ ${resposta}`;
    btn.setAttribute('aria-label', `Resposta errada: ${resposta}`);
  } else {
    pontuacao++;
  }

  const feedback = document.getElementById('feedback-explicacao');
  if (feedback && explicacao) {
    feedback.className = acertou ? 'feedback-correto' : 'feedback-errado';
    feedback.innerHTML = `
      <span class="feedback-icone">${acertou ? '✅' : '❌'}</span>
      <span class="feedback-texto">${explicacao}</span>
    `;
    feedback.classList.remove('oculto');
  }

  const btnProx = document.createElement('button');
  btnProx.innerText = perguntaAtual + 1 < perguntas.length ? 'Próxima Pergunta ➜' : 'Ver Resultado';
  btnProx.classList.add('botao-proxima');
  btnProx.onclick = proximaPergunta;
  document.getElementById('opcoes').appendChild(btnProx);
}

function proximaPergunta() {
  perguntaAtual++;
  if (perguntaAtual < perguntas.length) {
    mostrarPergunta();
  } else {
    mostrarResultado();
  }
}

function mostrarResultado() {
  ocultarTelas();
  document.getElementById('tela-resultado').classList.remove('oculto');
  const total = perguntas.length;
  const pct = Math.round((pontuacao / total) * 100);

  let msg = '';
  if (pct === 100) msg = '🏆 Perfeito! Você é um exemplo no trânsito!';
  else if (pct >= 70) msg = '✅ Ótimo! Você conhece bem as regras de segurança.';
  else if (pct >= 50) msg = '⚠️ Regular. Vale revisar as normas de trânsito!';
  else msg = '❌ Atenção! Aprenda mais sobre segurança no trânsito.';

  document.getElementById('mensagem-final').innerText = msg;
  document.getElementById('pontuacao-final').innerText = `Você acertou ${pontuacao} de ${total} (${pct}%)`;
  document.getElementById('resultado-usuario').innerText = `${nomeUsuario} — ${cursoUsuario}`;

  salvarParticipante(nomeUsuario, cursoUsuario, pontuacao, total);
}

function reiniciar() {
  ocultarTelas();
  document.getElementById('tela-tipo-pergunta').classList.remove('oculto');
}

// =====================
// PULAR — bloqueado após responder
// =====================
function pularPergunta() {
  if (pulosRestantes <= 0 || respondeuAtual) return;

  pulosRestantes--;
  atualizarBotaoPular();

  const usadas = perguntas.map(p => p.pergunta);
  const banco = tipoPergunta === 'verdadeiro-falso' ? bancoPerguntasVF.transito : bancoPerguntas.transito;
  const disponiveis = banco.filter(p => !usadas.includes(p.pergunta));

  if (disponiveis.length > 0) {
    perguntas[perguntaAtual] = disponiveis[Math.floor(Math.random() * disponiveis.length)];
  } else {
    perguntaAtual++;
    if (perguntaAtual >= perguntas.length) { mostrarResultado(); return; }
  }
  mostrarPergunta();
}

function atualizarBotaoPular() {
  const btn = document.getElementById('btn-pular');
  if (!btn) return;
  const bloqueado = respondeuAtual || pulosRestantes <= 0;
  btn.disabled = bloqueado;
  btn.textContent = `Pular Pergunta (${pulosRestantes})`;
  btn.style.opacity = bloqueado ? '0.25' : '1';
  btn.style.pointerEvents = bloqueado ? 'none' : 'auto';
}

function atualizarProgresso() {
  document.getElementById('progresso').textContent = `Pergunta ${perguntaAtual + 1} de ${perguntas.length}`;
  const pct = ((perguntaAtual + 1) / perguntas.length) * 100;
  document.getElementById('progresso-barra-preenchido').style.width = pct + '%';
}

// =====================
// ALERTA
// =====================
function exibirAlerta(mensagem) {
  const alerta = document.getElementById('alerta');
  alerta.textContent = mensagem;
  alerta.classList.remove('oculto');
  setTimeout(() => alerta.classList.add('oculto'), 5000);
}