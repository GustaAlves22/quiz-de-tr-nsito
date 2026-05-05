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
// BANCO DE PERGUNTAS — 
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
      correta: "Até 7 anos e meio ou 1,45 m de altura",
      opcoes: ["Até 5 anos", "Até 7 anos e meio ou 1,45 m de altura", "Até 10 anos", "Até 12 anos"],
      explicacao: "A resolução CONTRAN 619/2016 define que crianças até 7,5 anos ou abaixo de 1,45 m devem usar assento de retenção adequado ao peso. Bebês usam bebê-conforto; crianças maiores usam cadeirinha ou booster.",
      icone: "cadeirinha"
    },
    {
      pergunta: "O que o motorista deve fazer ao se aproximar de uma faixa de pedestre sem semáforo?",
      correta: "Reduzir a velocidade e dar preferência ao pedestre",
      opcoes: ["Acelerar para passar antes do pedestre", "Buzinar para avisar o pedestre", "Reduzir a velocidade e dar preferência ao pedestre", "Parar somente se o pedestre já estiver na faixa"],
      explicacao: "O motorista deve reduzir a velocidade e parar antes da faixa sempre que houver pedestre aguardando, não apenas quando ele já estiver atravessando. É obrigação legal, não cortesia.",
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
      explicacao: "O Brasil registra cerca de 35 mortes por dia no trânsito, somando aproximadamente 33 mil mortes por ano. Isso coloca o país entre os mais letais do mundo no trânsito.",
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
      explicacao: "A zona escolar é a área de até 250 metros ao redor de escolas. O limite de velocidade é reduzido e a sinalização deve ser reforçada, pois o risco a crianças é maior.",
      icone: "zona-escolar"
    },
    {
      pergunta: "Qual é a distância segura de seguimento recomendada entre veículos?",
      correta: "Depende da velocidade — geralmente 2 segundos de distância",
      opcoes: ["1 metro por km/h de velocidade", "Depende da velocidade — geralmente 2 segundos de distância", "5 metros fixos", "10 metros fixos"],
      explicacao: "A regra dos 2 segundos é prática e confiável: escolha uma referência fixa, e o tempo entre o carro à frente e o seu passar por ela deve ser de no mínimo 2 segundos. Em chuva, dobre.",
      icone: "distancia"
    },
    {
      pergunta: "O que o condutor deve fazer ao perceber cansaço durante uma viagem longa?",
      correta: "Parar em local seguro e descansar",
      opcoes: ["Aumentar o volume do rádio para se manter acordado", "Tomar muito café e continuar", "Parar em local seguro e descansar", "Ligar o ar-condicionado no máximo"],
      explicacao: "Micro-sonos duram de 3 a 30 segundos. A 100 km/h, 3 segundos significa percorrer mais de 80 metros às cegas. Rádio e café são medidas temporárias — a única solução real é descansar.",
      icone: "sono"
    },
    {
      pergunta: "A cor amarela utilizada na campanha Maio Amarelo representa o quê?",
      correta: "Atenção — o mesmo significado do semáforo amarelo",
      opcoes: ["Alegria e esperança", "Atenção — o mesmo significado do semáforo amarelo", "Luto pelas vítimas", "Velocidade e movimento"],
      explicacao: "O amarelo do semáforo pede atenção e preparação. A campanha usa essa cor justamente para lembrar a todos que o trânsito exige foco, cuidado e responsabilidade a cada momento.",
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
      explicacao: "A seta (pisca) deve ser acionada antes de qualquer mudança de direção ou de faixa, dando tempo para os outros motoristas se prepararem. Não usá-la é infração leve.",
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
      explicacao: "As placas de fundo azul são indicativas e informativas. A letra 'P' em fundo azul indica que o estacionamento é permitido no local, podendo haver restrições de horário.",
      icone: "estacionamento"
    },
    {
      pergunta: "O uso de faróis baixos durante o dia em rodovias é:",
      correta: "Obrigatório",
      opcoes: ["Opcional", "Obrigatório", "Permitido apenas à noite", "Proibido"],
      explicacao: "O CTB (art. 40-A) torna obrigatório o uso de farol baixo durante o dia em rodovias. Aumenta a visibilidade do veículo e reduz acidentes em pistas de pista simples.",
      icone: "farol"
    },
    {
      pergunta: "Qual é a atitude correta ao avistar um animal na pista?",
      correta: "Reduzir a velocidade e parar se necessário",
      opcoes: ["Acelerar para passar logo", "Buzinar para espantar o animal", "Reduzir a velocidade e parar se necessário", "Ultrapassar pelo acostamento"],
      explicacao: "Animais na pista são imprevisíveis. Buzinar pode assustá-los e piorar a situação. Reduzir a velocidade e aguardar é a atitude mais segura para todos.",
      icone: "perigo"
    },
    {
      pergunta: "Em situações de neblina intensa, qual farol deve ser usado?",
      correta: "Farol baixo ou luz de neblina",
      opcoes: ["Farol alto", "Farol baixo ou luz de neblina", "Pisca-alerta", "Farol de milha"],
      explicacao: "O farol alto em neblina cria reflexo nas partículas de água, prejudicando ainda mais a visibilidade. O farol baixo ou o farol de neblina projeta a luz para baixo, iluminando melhor a pista.",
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
      explicacao: "Placas triangulares com borda vermelha são de advertência — alertam o motorista sobre perigo à frente. O ponto de exclamação indica perigo geral, sem especificação do tipo.",
      icone: "advertencia"
    },
    {
      pergunta: "Qual é a função do cinto de três pontos?",
      correta: "Manter o ocupante preso em caso de colisão",
      opcoes: ["Aumentar o conforto do banco", "Manter o ocupante preso em caso de colisão", "Proteger só a cabeça", "Aumentar a velocidade segura"],
      explicacao: "O cinto de três pontos (inventado pela Volvo em 1959) distribui a força de impacto pelo tórax, clavícula e pelve, reduzindo em até 45% o risco de morte em colisões frontais.",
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
      pergunta: "Qual é a multa por estacionar em local proibido?",
      correta: "Multa média (R$ 130,16) e 4 pontos na CNH",
      opcoes: ["Multa leve (R$ 88,38)", "Multa média (R$ 130,16) e 4 pontos na CNH", "Multa grave (R$ 195,23)", "Multa gravíssima (R$ 293,47)"],
      explicacao: "Estacionar em local proibido é infração média, com multa de R$ 130,16 e 4 pontos na CNH. Inclui calçadas, faixas de pedestres e áreas reservadas.",
      icone: "estacionamento"
    },
    {
      pergunta: "O que significa a placa de 'Pare'?",
      correta: "Obrigação de parar completamente",
      opcoes: ["Atenção para perigo", "Obrigação de parar completamente", "Proibido estacionar", "Velocidade máxima"],
      explicacao: "A placa de PARE exige parada total do veículo antes de prosseguir. É uma sinalização de regulamentação que prioriza a segurança em cruzamentos.",
      icone: "advertencia"
    },
    {
      pergunta: "É obrigatório usar capacete em motocicletas?",
      correta: "Sim, para motorista e passageiro",
      opcoes: ["Apenas para o passageiro", "Sim, para motorista e passageiro", "Apenas em rodovias", "Não é obrigatório"],
      explicacao: "O uso de capacete é obrigatório para condutores e passageiros de motocicletas em qualquer situação. Reduz em até 40% o risco de morte em acidentes.",
      icone: "capacete"
    },
    {
      pergunta: "Qual é a idade mínima para tirar a CNH no Brasil?",
      correta: "18 anos para categoria B",
      opcoes: ["16 anos", "18 anos para categoria B", "21 anos", "25 anos"],
      explicacao: "A idade mínima para obter a CNH categoria B (carros de passeio) é 18 anos. Para motos, é 18 anos também, mas com progressão obrigatória.",
      icone: "cnh"
    },
    {
      pergunta: "O que é uma rodovia?",
      correta: "Via de trânsito rápido com acesso controlado",
      opcoes: ["Rua urbana comum", "Via de trânsito rápido com acesso controlado", "Estrada de terra", "Ciclovia"],
      explicacao: "Rodovias são vias de trânsito rápido com acesso controlado, projetadas para velocidades elevadas e separação de sentidos. Exigem sinalização específica e regras rigorosas.",
      icone: "velocidade"
    },
    {
      pergunta: "É permitido dirigir com o pé descalço?",
      correta: "Não, é proibido",
      opcoes: ["Sim, se o pé estiver limpo", "Não, é proibido", "Apenas em emergências", "Apenas à noite"],
      explicacao: "Dirigir descalço é proibido pelo CTB, pois compromete o controle do veículo. O pé deve estar calçado adequadamente para operar os pedais com segurança.",
      icone: "proibido"
    },
    {
      pergunta: "O que é considerado ultrapassagem perigosa?",
      correta: "Quando não há visibilidade suficiente",
      opcoes: ["Quando o veículo é rápido", "Quando não há visibilidade suficiente", "Quando é feita à noite", "Quando o motorista está cansado"],
      explicacao: "Ultrapassagem perigosa ocorre quando não há visibilidade adequada do trânsito no sentido contrário. É infração gravíssima e pode causar acidentes fatais.",
      icone: "proibido-ultrapassar"
    },
    {
      pergunta: "Qual é o limite de velocidade em zona escolar?",
      correta: "Geralmente 30 km/h",
      opcoes: ["40 km/h", "Geralmente 30 km/h", "50 km/h", "60 km/h"],
      explicacao: "Em zonas escolares, o limite é reduzido para 30 km/h durante o horário de funcionamento das escolas, para proteger crianças e pedestres.",
      icone: "zona-escolar"
    },
    {
      pergunta: "O que é o exame toxicológico?",
      correta: "Exame obrigatório para renovação da CNH",
      opcoes: ["Teste de álcool no sangue", "Exame obrigatório para renovação da CNH", "Verificação de visão", "Teste de reflexos"],
      explicacao: "O exame toxicológico detecta substâncias psicoativas e é obrigatório para renovação da CNH em categorias C, D e E. Visa prevenir acidentes causados por drogas.",
      icone: "alcool"
    }
  ]
};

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
    { pergunta: "Buzinar em excesso nas cidades é permitido para alertar pedestres.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. A buzina deve ser usada apenas para alertar sobre perigo iminente. Buzinar em excesso, por impaciência ou pressionar outros motoristas, é infração leve.", icone: "proibido" },
    { pergunta: "Em rodovia, o uso do farol baixo durante o dia é obrigatório.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. O CTB tornou obrigatório o farol baixo nas rodovias durante o dia. Aumenta a visibilidade do veículo em até 140 metros.", icone: "farol" },
    { pergunta: "Placas de advertência têm formato triangular com borda vermelha.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. O formato triangular com borda vermelha identifica internacionalmente as placas de advertência, que alertam sobre riscos à frente.", icone: "advertencia" },
    { pergunta: "A linha amarela contínua na pista permite ultrapassagem quando a via estiver vazia.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. A linha contínua proíbe ultrapassagem independentemente das condições de tráfego. A proibição existe por razão de geometria da via, não de fluxo.", icone: "proibido-ultrapassar" },
    { pergunta: "Motorista pode estacionar a menos de 5 metros antes de esquina.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. O CTB proíbe estacionar a menos de 5 metros de esquinas e bocas de lobo. A infração é grave (4 pontos) pois prejudica a visibilidade.", icone: "proibido" },
    { pergunta: "Passageiro sem cinto no banco traseiro pode ser multado.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. A responsabilidade pelo uso do cinto é do próprio passageiro (se maior de idade) e do motorista, que pode ser multado se alguém no veículo não estiver usando.", icone: "cinto" },
    { pergunta: "Motociclistas não precisam usar capacete se estiverem em baixa velocidade.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. O capacete é obrigatório em qualquer velocidade para motoristas e passageiros de motocicleta. A maioria dos acidentes fatais em motos ocorre a baixa velocidade.", icone: "capacete" },
    { pergunta: "É proibido dirigir com menos de 6 pontos na CNH.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. A CNH é suspensa quando o motorista acumula 20 pontos (em 12 meses). Não existe proibição por ter menos de 6 pontos — a pontuação funciona ao contrário.", icone: "cnh" },
    { pergunta: "O registro do veículo deve ser renovado anualmente com o licenciamento.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. O CRLV (documento do veículo) deve ser renovado todo ano com o pagamento do licenciamento. Circular sem ele é infração grave.", icone: "documento" },
    { pergunta: "Linha tracejada no centro da pista indica que a ultrapassagem é permitida com cuidado.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. Linha tracejada significa que a ultrapassagem é permitida quando há segurança — visibilidade adequada, sem veículos em sentido contrário próximos.", icone: "proibido-ultrapassar" },
    { pergunta: "Em cruzamento com sinalização de pare, o motorista pode avançar sem parar se não houver trânsito.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. A placa de PARE exige parada total obrigatória, independentemente do fluxo. O motorista deve parar, verificar e só então avançar.", icone: "advertencia" },
    { pergunta: "O uso de luz alta é permitido em rodovias quando não há veículos no sentido contrário.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. O farol alto ilumina mais longe, mas deve ser desligado ao encontrar ou ultrapassar outro veículo, pois ofusca o motorista e pode causar acidentes.", icone: "farol" },
    { pergunta: "Abaixo de 21 anos, a CNH tem validade de 5 anos.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. A validade da CNH depende da faixa etária: até 50 anos = 10 anos; de 50 a 70 = 5 anos; acima de 70 = 3 anos. Não há regra especial abaixo de 21.", icone: "cnh" },
    { pergunta: "A placa de pare exige parada total antes de cruzar a via.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. PARE significa parada completa com velocidade zero. Desacelerar sem parar totalmente é infração gravíssima (7 pontos), pois ignora a sinalização.", icone: "advertencia" },
    { pergunta: "Ultrapassar pelo acostamento é permitido em qualquer rodovia.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. Ultrapassar pelo acostamento é proibido e perigoso. O acostamento existe para paradas de emergência, não para ultrapassagem.", icone: "proibido" },
    { pergunta: "Cadeirinha infantil deve ser usada em veículos de passeio para crianças pequenas.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. O uso de assento de retenção infantil é obrigatório e reduz em até 71% o risco de morte em acidentes para crianças pequenas.", icone: "cadeirinha" },
    { pergunta: "É obrigatório parar completamente no sinal amarelo do semáforo.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. O sinal amarelo indica que o verde está terminando e exige parada imediata. Avançar no amarelo é infração grave.", icone: "advertencia" },
    { pergunta: "Beber uma lata de cerveja não afeta a capacidade de dirigir.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. Mesmo uma pequena quantidade de álcool afeta reflexos, percepção e tomada de decisões. A tolerância zero no Brasil proíbe qualquer consumo.", icone: "alcool" },
    { pergunta: "Ciclistas devem usar a ciclovia quando disponível.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. Ciclovias são vias exclusivas para bicicletas e devem ser priorizadas pelos ciclistas para maior segurança.", icone: "pedestre" },
    { pergunta: "É permitido dirigir sem a CNH.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. Dirigir sem CNH é infração gravíssima, com multa de R$ 880,41 e apreensão do veículo.", icone: "cnh" },
    { pergunta: "O farol alto deve ser usado à noite em vias não iluminadas.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. À noite, em vias sem iluminação, o farol alto é obrigatório para aumentar a visibilidade.", icone: "farol" },
    { pergunta: "É proibido transportar crianças no colo do passageiro.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. Transportar criança no colo é extremamente perigoso, pois em uma colisão ela se torna um projétil. É infração gravíssima.", icone: "cadeirinha" },
    { pergunta: "A velocidade máxima em estradas federais é 110 km/h.", correta: "Verdadeiro", opcoes: ["Verdadeiro", "Falso"], explicacao: "Verdadeiro. Em estradas federais, o limite é 110 km/h para carros de passeio, desde que sinalizado.", icone: "velocidade" },
    { pergunta: "É obrigatório sinalizar com a mão ao mudar de direção.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. A sinalização com a mão é opcional, mas o uso da seta (pisca) é obrigatório antes de qualquer mudança de direção.", icone: "seta" },
    { pergunta: "O trânsito é a principal causa de morte no Brasil.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. Embora seja uma das principais causas externas, as doenças cardiovasculares são a principal causa de morte no país.", icone: "perigo" },
    { pergunta: "É permitido estacionar na calçada.", correta: "Falso", opcoes: ["Verdadeiro", "Falso"], explicacao: "Falso. Estacionar na calçada é proibido e infração média, pois prejudica a circulação de pedestres.", icone: "estacionamento" }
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
    // aria-label para acessibilidade
    btn.setAttribute('aria-label', `Resposta: ${opcao}`);
    btn.onclick = () => verificarResposta(btn, opcao, p.correta, p.explicacao);
    opcoes.appendChild(btn);
  });
}

function verificarResposta(btn, resposta, correta, explicacao) {
  // Bloqueia pular
  respondeuAtual = true;
  atualizarBotaoPular();

  const acertou = resposta === correta;

  // Marca botões com cor + ícone acessível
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

  // Exibir feedback educativo
  const feedback = document.getElementById('feedback-explicacao');
  if (feedback && explicacao) {
    feedback.className = acertou ? 'feedback-correto' : 'feedback-errado';
    feedback.innerHTML = `
      <span class="feedback-icone">${acertou ? '✅' : '❌'}</span>
      <span class="feedback-texto">${explicacao}</span>
    `;
    feedback.classList.remove('oculto');
  }

  // Botão próxima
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