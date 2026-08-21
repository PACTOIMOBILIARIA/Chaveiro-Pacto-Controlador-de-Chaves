-- Dados iniciais importados da planilha Google.
-- Pode executar novamente: os registros existentes nao serao duplicados.

begin;

with seed (
  sheet_name, tipo_imovel, placa, valor, bairro, referencia,
  chaveiro, endereco, proprietario, taxas
) as (
values
  ('APARTAMENTOS', 'APARTAMENTO', '', 'R$ 1.100,00', 'JARDIM LA SALLE', '2157', '4A', 'ANGELO GIACHINI, 341, AP 12', 'ADHEMAR MONTEIRO', ''),
  ('APARTAMENTOS', 'APARTAMENTO', '', 'R$ 1.250,00', 'VILA PIONEIRA', '1621', '3I', 'PINHAL, 181, AP 02', 'ROMILDA GUILLAND', ''),
  ('APARTAMENTOS', 'APARTAMENTO', '', 'R$ 1.300,00', 'JARDIM COOPAGRO', '2517', '4A', 'Joao Pedro Bordignon, 698, ap 04', 'MIGUEL RECH', ''),
  ('APARTAMENTOS', 'APARTAMENTO', '', 'R$ 1.350,00', 'VILA BECKER', '', '', '', '', ''),
  ('APARTAMENTOS', 'APARTAMENTO', '', 'R$ 1.490,00', 'VILA INDUSTRIAL', '2317', '4C', 'ALMIRANTE BARROSO, 3536, FLAT', 'SHERMAN DOUGLAS COLASSO', ''),
  ('APARTAMENTOS', 'APARTAMENTO', '', 'R$ 1.500,00', 'JARDIM PANCERA', '1560', '3G', 'PASTOR UWE GREGGERSEN, 831, AP 32, BLOCO 01', 'DIRCE POLETTO MURARA', ''),
  ('APARTAMENTOS', 'APARTAMENTO', '', 'R$ 1.500,00', 'JARDIM CONCORDIA', '1610', '3E', 'PEDRO ALVARES CABRAL, 2330, AP 108', 'CLEUZA FURTADO ZOCCA', ''),
  ('APARTAMENTOS', 'APARTAMENTO', '', 'R$ 1.550,00', 'CENTRO', '2004', '3H', 'BARAO DO RIO BRANCO, 1645, AP 21', 'VM PARTICIPAÇÕES', ''),
  ('APARTAMENTOS', 'APARTAMENTO', '', 'R$ 1.700,00', 'JARDIM PAULISTA', '3065', '3A', 'SAO FRANCISCO FALSO, 31, AP 24, BLOCO 01', 'SUELI PLESCHT', ''),
  ('APARTAMENTOS', 'APARTAMENTO', '', 'R$ 1.720,00', 'VILA INDUSTRIAL', '2832', '3B', 'TREZE DE ABRIL, 1127, AP 201', 'EVERTON LEANDRO', ''),
  ('APARTAMENTOS', 'APARTAMENTO', '', 'R$ 2.100,00', 'JARDIM TOCANTINS', '3112', '4F', 'Romeu Alfredo Markus 1862, ap 302, Bl 01 - 4F REF 3112', 'LAURO CHAVEIRO', ''),
  ('APARTAMENTOS', 'APARTAMENTO', '', 'R$ 2.100,00', 'JARDIM TOCANTINS', '3113', '4F', 'Romeu Alfredo Markus 1862, ap 503, Bl 02 - 4F REF 3113', 'LAURO CHAVEIRO', ''),
  ('APARTAMENTOS', 'APARTAMENTO', '', 'R$ 2.200,00', 'VILA INDUSTRIAL', '568', '4F', 'LEDOINO JOSE BIAVATTI, 1816, AP 204', 'NERI JOSE', ''),
  ('APARTAMENTOS', 'APARTAMENTO', '', 'R$ 2.250,00', 'VILA BECKER', '2986', '4A', 'PRATA 279 AP 301', 'ADENIR BORTOLOTTO', '350,00 COND + GÁS'),
  ('APARTAMENTOS', 'APARTAMENTO', 'PVC', 'R$ 2.300,00', 'TOCANTINS', '3062', '3C', 'Romeu Alfredo Markus 1862, ap 608, Bloco 01', 'ROMILDA GUILLAND', ''),
  ('APARTAMENTOS', 'APARTAMENTO', '', 'R$ 2.500,00', 'JARDIM LA SALLE', '3104', 'DESOCUPA EM AGOSTO', 'FORMOSA, 2405, AP 23 - REF 3104', 'STEFANI MERTZ', ''),
  ('APARTAMENTOS', 'APARTAMENTO', '', 'R$ 2.700,00', 'CENTRO', '2716', '', 'Santos Dumont 1981 ap 12, Centro', 'ROSANGELA BELOTTO', ''),
  ('APARTAMENTOS', 'APARTAMENTO', '', 'R$ 2.700,00', 'JD PORTO ALEGRE', '1295', '4I', 'São Paulo 55, ap 01', '', ''),
  ('APARTAMENTOS', 'APARTAMENTO', '', 'R$ 2.800,00', 'CENTRO', '2994', 'PROP', 'SANTOS DUMONT, 1810, AP 13', 'ROSANGELA BELOTTO', ''),
  ('APARTAMENTOS', 'APARTAMENTO', '', 'R$ 2.950,00', 'VILA INDUSTRIAL', '1943', '4D', 'SANTOS DUMONT, 3884, AP 203', 'MARGARETE IANE FINGER ', ''),
  ('APARTAMENTOS', 'APARTAMENTO', '', 'R$ 3.000,00', 'CENTRO', '3068', 'S/C', 'Santos Dumont, 3059, ap 202', 'Eliane Otto', ''),
  ('APARTAMENTOS', 'APARTAMENTO', '', 'R$ 3.350,00', 'VILA INDUSTRIAL', '3014', 'ANDRE POSTO', 'SANTOS DUMONT, 4285', '', ''),
  ('APARTAMENTOS', 'APARTAMENTO', '', 'R$ 3.500,00', 'CENTRO', '3115', 'PROP', 'Almiante Barroso 2458, ap, Centro', 'Ana Weber', ''),
  ('APARTAMENTOS', 'APARTAMENTO', '', 'R$ 4.500,00', 'CENTRO', '3093', '4E', 'DA LIBERDADE, 1684, LIVING, AP 1102', 'KLEBER FERREIRA KLEN', ''),
  ('APARTAMENTOS', 'APARTAMENTO', '', 'R$ 4.500,00', 'CENTRO', '2784', 'PROP', 'ALMIRANTE BARROSO, 2976, AP 11', '', ''),
  ('APARTAMENTOS', 'APARTAMENTO', '', 'R$ 4.800,00', 'CENTRO', '2940', '4E', 'DA LIBERDADE, 1684, LIVING, AP 1303', '', ''),
  ('APARTAMENTOS', 'APARTAMENTO', '', 'R$ 5.900,00', 'VILA INDUSTRIAL', '3095', 'BLUME - LISE', 'BORGES DE MEDEIROS, 1801, AP 1501', 'BLUME EMPREENDIMENTOS', ''),
  ('APARTAMENTOS', 'APARTAMENTO', '', '', 'JARDIM LA SALLE', 'COND', '1G', 'AUGUSTO FORMIGHIERI, Nº 453 (PEDRON)', 'FERNANDO PEDRON', ''),
  ('APARTAMENTOS', 'APARTAMENTO', '', '', 'JARDIM LA SALLE', 'COND', '1A', 'GUARANI 2210 (GRADISKI)', 'ALEXANDRE GRADISKI', ''),
  ('APARTAMENTOS', 'APARTAMENTO', '', '', 'CENTRO', 'COND', '1A', 'ALMIRANTE BARROSO 2258 (CARTORIO)', 'WALMIR GRANDE', ''),
  ('APARTAMENTOS', 'APARTAMENTO', '', '', 'VILA BECKER', 'COND', '1C', 'LEONIR GIARETTA 626 (LOCATELLI)', 'IOLANDA LOCATELLI', ''),
  ('APARTAMENTOS', 'APARTAMENTO', '', '', 'CENTRO', 'COND', '1D', 'SARANDI 698 (DLF)', 'DELFINO GRANDO', ''),
  ('APARTAMENTOS', 'APARTAMENTO', '', '', 'TOCANTINS', 'COND', '1D', 'CARLOS DALLAGNOL 177 (HARTMANN)', 'NESTOR HARTMANN', ''),
  ('APARTAMENTOS', 'APARTAMENTO', '', '', 'CENTRO', 'COND', '1E', 'SARANDI 334 (AQUAFIBRAS)', 'AQUAFIBRAS', ''),
  ('APARTAMENTOS', 'APARTAMENTO', '', '', 'CENTRO ', 'COND', '1G', 'SARANDI 1129 (JVA)', 'ADENIR BORTOLOTTO', ''),
  ('APARTAMENTOS', 'APARTAMENTO', '', '', 'JARDIM LA SALLE', 'COND', '1H', 'BEIJA FLOR 45 (DIELGA)', 'DIELGA', ''),
  ('APARTAMENTOS', 'APARTAMENTO', '', '', 'VILA INDUSTRIAL', 'COND', '1I', 'PARIGOT DE SOUZA, 4253', 'ALEXANDRE MERTZ', ''),
  ('APARTAMENTOS', 'APARTAMENTO', '', '', 'CENTRO', 'COND', '2B', 'SARANDI, 1129 (JVA)', 'J.V.A.', ''),
  ('APARTAMENTOS', 'APARTAMENTO', '', '', 'JARDIM LA SALLE', 'COND', '1C', 'ANGELO GIACHINI, 341 (MONTEIRO)', 'ADHEMAR MONTEIRO', ''),
  ('CASASeSOBRADOS', 'CASA', '', 'R$ 1.300,00', 'JARDIM PANORAMA II', '3114', '5E', 'Aparecida Lopes Castilho, 527', 'MICHELLE RAYANE ALVES', ''),
  ('CASASeSOBRADOS', 'CASA', '', 'R$ 1.300,00', 'JARDIM PANORAMA', '1299', '5G', 'TEREZA BARBIERI, 254', 'LUIZ SCHIO ', ''),
  ('CASASeSOBRADOS', 'CASA', '', 'R$ 1.450,00', 'VILA PIONEIRA', '2524', '6G', 'EMMA HUBNER, 996 - 6G', 'MARIA APARECIDA FERREIRA', ''),
  ('CASASeSOBRADOS', 'CASA', '', 'R$ 1.500,00', 'SÃO FRANCISCO', '1097', '6E', 'Josefina Reffatti, 8716 - REF 1097 - 6E', 'JOAO MENIN', ''),
  ('CASASeSOBRADOS', 'CASA', '', 'R$ 1.500,00', 'JARDIM PORTO ALEGRE', '3102', '6D', 'Parana 390, fundos - REF 3102 - 6D', 'MARLI HOFFMANN', ''),
  ('CASASeSOBRADOS', 'CASA', '', 'R$ 1.600,00', 'JARDIM COOPAGRO', '1238', '6C', 'Padre Lino Beal, 694 (Frente)', 'ADENIR PEDRO BORTOLOTTO', ''),
  ('CASASeSOBRADOS', 'CASA', '', 'R$ 1.600,00', 'CENTRO', '', '5B', 'EPITACIO, 170 - REF - 5B', 'ARLETE MARIA DALLAGNOL', ''),
  ('CASASeSOBRADOS', 'CASA', '', 'R$ 1.800,00', 'JARDIM EUROPA', '2973', '5H', 'LAURO ECKSTEIN, 70', 'KEILA APARECIDA RODRIGUES DA SILVA', ''),
  ('CASASeSOBRADOS', 'CASA', '', 'R$ 2.200,00', 'JARDIM PANORAMA', '3119', 'PROP', 'CELIA MAZZAFERRO, 219', 'MAIARA VIANA DE LIMA', ''),
  ('CASASeSOBRADOS', 'CASA', '', 'R$ 2.200,00', 'VILA PIONEIRO', '3117', '6D ', 'CUBA, 141', 'MIRIAN - 45 9800-1813', ''),
  ('CASASeSOBRADOS', 'CASA', '', 'R$ 2.300,00', 'JARDIM CONCORDIA', '3098', '6I', 'Arduino Eugenio Donin, 478 - 6I', 'TIAGO MAURICIO SCHRANK', ''),
  ('CASASeSOBRADOS', 'CASA', '', 'R$ 2.500,00', 'JARDIM PORTO ALEGRE', '2853', '5E', 'PARANA, 1041 - 5E', 'ETORE RAINERI', ''),
  ('CASASeSOBRADOS', 'CASA', '', 'R$ 2.550,00', 'JARDIM PANCERA', '1369', '6G', 'BOM PASTOR, 1241', '', ''),
  ('CASASeSOBRADOS', 'CASA', '', 'R$ 2.750,00', 'VILA INDUSTRIAL', '2959', '5C', 'SANTO ANGELO, 568', 'ADENIR PEDRO BORTOLOTTO', ''),
  ('CASASeSOBRADOS', 'CASA', '', 'R$ 2.990,00', 'JARDIM PARIZOTTO', '2833', '5I', 'Dom Pedro II 664 - 5I', 'VM PARTICIPAÇÕES LTDA', ''),
  ('CASASeSOBRADOS', 'CASA', '', 'R$ 3.000,00', 'VILA BECKER', '3089', 'S/C', 'ARGENTINA 78, REF 3089 ', 'Marcelo Alann Fernandes Costa Carlot', ''),
  ('CASASeSOBRADOS', 'CASA', 'PVC', 'R$ 3.350,00', 'JARDIM GISELA', '2884', 'S/C', 'ANAPOLIS, 255', 'FABIOLA DE ALMEIDA OLIVEIRA', ''),
  ('CASASeSOBRADOS', 'CASA', '', 'R$ 4.800,00', 'JARDIM PANCERA', '2997', '5D', 'VINICIUS DE MORAES, 632 - 5D', 'ANDRE FONTANA', ''),
  ('CASASeSOBRADOS', 'CASA', '', 'R$ 4.900,00', 'VILA BECKER', '2993', '6C', 'Salvador 72, Vila Becker - REF 2993 - 6C', 'ADRIANE', ''),
  ('CASASeSOBRADOS', 'CASA', '', 'R$ 5.300,00', 'JARDIM LA SALLE', '3110', '5A', 'GENERAL ALCIDES ETCHEGOYEN, 745 - 5A - REF 3110', 'RODRIGO ROSSETTO', ''),
  ('CASASeSOBRADOS', 'CASA', '', 'R$ 5.500,00', 'JARDIM ANAPOLIS', '3081', '5I', 'ANTONIO GAFFURI, 577 - 5I', 'JULIANO GARCIA', ''),
  ('CASASeSOBRADOS', 'CASA', '', 'R$ 6.100,00', 'JARDIM PANCERA', '2893', 'COMBINAR', 'PRESIDENTE CAFE FILHO, 178 ', 'ANDRE FONTANA', ''),
  ('CASASeSOBRADOS', 'CASA', '', 'R$ 8.000,00', 'JARDIM LA SALLE', '3073', 'COMBINAR', 'Formosa 2606, Jardim La Salle - REF 3073', 'CARLA', ''),
  ('CASASeSOBRADOS', 'CASA', '', '', 'CENTRO', 'COND', '1E', 'XV DE NOVEMBRO 698', 'MARCIA STOFFEL', ''),
  ('CASASeSOBRADOS', 'CASA', '', '', 'JARDIM LA SALLE', 'COND', '1F', 'CRISSIUMAL 3080', 'DELFINO GRANDO', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 700,00', 'CENTRO', '551', '7E', 'PIRATINI, 1158', 'LEUCIR MERLO', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 800,00', 'CENTRO', '2177', 'S/C', 'TIRADENTES, 1145', 'SOLANGE ADAMES', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 830,00', 'VILA OPERARIA', '2911', '7A', 'ALEMANHA, 199', '', ''),
  ('SALASeBARRACOES', 'SALA', 'PVC', 'R$ 1.000,00', 'JARDIM PORTO ALEGRE', '2673', 'S/C', 'Nossa Senhora de Fatima 184, Sala mezanino', 'ALISSON HAROLDO COSTA', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 1.050,00', 'CENTRO', '481', '7G', 'GUARANI, 1393, SALA 403', 'JONATHAN LEVI COVATI', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 1.100,00', 'JARDIM COOPAGRO', '2974', 'S/C', 'Cirne Lima 3469, sala 1 e 2, Jardim Coopagro', 'Thais Brito Luiz', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 1.200,00', 'VILA PIONEIRO', '1619', '7F', 'PINHAL, 181', 'ROMILDA', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 1.200,00', 'CENTRO', '2991', 'PROP', 'Santos Dumont 1981, sala 5, Centro - REF 2991', 'ROSANGELA BELOTTO', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 1.300,00', 'JARDIM COOPAGRO', '2975', 'S/C', 'Cirne Lima 3469, sala 1 e 2, Jardim Coopagro', 'Thais Brito Luiz', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 1.200,00', 'CENTRO', '1971', '8A', 'LARGO SAO VICENTE DE PAULO, 1333, SALA 86', 'MARIO ANTONIO ZANETTI', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 1.200,00', 'JARDIM TOCANTINS', '1664', '8E', 'CARLOS DALL''AGNOLO, 65, SALA 01', 'JOSEMAR RAIMUNDO DA SILVA', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 1.250,00', 'JARDIM LA SALLE', '523', '8D', 'Bento Munhoz da Rocha Neto, 2640, SALA 06', 'OLGA MARIA', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 1.500,00', 'JARDIM COOPAGRO', '3100', '8G', 'Joao Pedro Bordigon, 698', 'Olga Fernandes', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 1.800,00', 'VILA BECKER', '3116', 'PROP', 'CARLOS MATIAS BECKER, 279', 'BRENO JANDREY', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 1.800,00', 'CENTRO', '2639', '7D', 'RAIMUNDO LEONARDI, 1676, SALA 03', 'VALMOR MIORANZA', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 1.800,00', 'CENTRO', '1085', '7F', 'DOM PEDRO II,  2117, SALA 504', 'PAULO HENRIQUE BRANDALIZE NIEDERMEIER', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 1.800,00', 'JARDIM BRESSAN', '2202', 'S/C', 'PATO BRANCO, 93', 'MARIA DE LOURDES OLIVEIRA MUNIZ', ''),
  ('SALASeBARRACOES', 'SALA', 'PVC', 'R$ 1.850,00', 'VILA INDUSTRIAL', '2670', '8I', 'SANTO CAMPAGNOLO, 1216, SALA ESQUERDA', 'ARI SCHERER', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 1.990,00', 'CENTRO', '2209', '8B', 'RAIMUNDO LEONARDI ESQ. ALMIRANTE BARROSO, 1605, SALA 708', 'BLUME EMPREENDIMENTOS', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 2.500,00', 'LA SALLE', '2889', 'SEM CHAVES', 'AVENIDA MARIPA, 7000, VILLA NATTU', 'EDUARDO BIER', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 2.500,00', 'CENTRO', '1898', 'PROP', 'SARANDI 644 SALA 02', 'IDA MARIA CRUZ', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 2.500,00', 'CENTRO', '1942', '8C', 'MARIPA, 5321, SALA 02', 'DARLAN MARIO', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 2.622,00', 'JARDIM TOCANTINS', '1962', 'S/C', 'CELESTE MURARO, 148', 'NEXO COWORKING', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 2.990,00', 'JARDIM BRESSAN', '2109', '7H', 'PATO BRANCO, 21', 'BLUME EMPREENDIMENTOS', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 3.000,00', 'CENTRO', '3050', '7A', 'Largo São Vicente de Paulo, 1401, sala, Centro - REF', 'SCHAEDLER LOCAÇÕES DE IMÓVEIS LTDA', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 3.500,00', 'JD GISELA', '', '', '', '', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 3.500,00', 'CENTRO', '2918', 'S/C', 'GUARANI, 1209', 'Leni Orth', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 3.500,00', 'JARDIM GISELA', '2649', '7G', 'PARIGOT DE SOUZA, 1986, SALA 1º ANDAR', 'MARIO BONATTO', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 3.500,00', 'JARDIM LA SALLE', '2417', 'S/C', 'AVENIDA MARIPA, 7000, VILLA NATTU', 'EDUARDO BIER', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 3.700,00', 'CENTRO', '2992', 'PROP', 'Tiradentes 1135, sala frente, centro - Ref 2992', 'SOLANGE ADAMES', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 3.900,00', 'JARDIM PORTO ALEGRE', '944', 'PROP LOTÉRICA', 'Parigot de Souza, 1089 sala - REF 944', 'PAULO PROCHNAU', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 3.900,00', 'CENTRO', '2556/3031/3032', '7C', 'Sarandi 1129, sala 2', 'J.V.A. ADMINITRADORA DE IMÓVEIS LTDA', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 3.900,00', 'CENTRO', '2860', 'MAXIEL', 'Nossa Senhora do Rocio 1399', 'V.M. ADMINSITRADORA DE IMÓVEIS', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 3.900,00', 'CENTRO', '621', '8A', 'ARMANDO LUIZ ARROSI, 1003', 'LOIVA JOHANNS', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 3.900,00', 'JARDIM PORTO ALEGRE', '1365', '7B', 'AVENIDA PARIGOT DE SOUZA, 1022, SALA 03', 'PAULO PROCHNAU', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 4.000,00', 'CENTRO', '2472', 'S/C', 'Tiradentes, 1145, SALA 1', 'SOLANGE ADAMES', ''),
  ('SALASeBARRACOES', 'SALA', 'PVC', 'R$ 4.000,00', 'CENTRO', '2144', '7E', 'NOSSA SENHORA DO ROCIO, 1414', 'ROMARIO LIMBERGER', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 4.000,00', 'JARDIM LA SALLE', '2418', 'S/C', 'AVENIDA MARIPA, 7000, VILLA NATTU', 'EDUARDO BIER', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 4.500,00', 'JARDIM PANORAMA II', '3056', 'PROP', 'JOAO ROLAND LENTSCH, 383', 'Douglas Ricardo Zotti', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 4.500,00', 'CENTRO', '3010', '7B', 'PIRATINI, 1983', '', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 4.500,00', 'CENTRO', '1959', '7C', 'TIRADENTES, 1002', 'JOAO ROBERTO WINNIKES', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 5.000,00', 'VILA BOA ESPERANCA', '3063', 'PROP', 'PINHAL, 100', 'VALCIR LUIZ RODRIGUES DA SILVA', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 5.000,00', 'AREA RURAL', '2919', 'S/C', 'Linha gramado, 80, Distrito de Bom Principio', 'GRACIELI ELIANI GORLACH FUEHR', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 5.000,00', 'VILA BECKER', '1558', 'SARDO', 'Redentor 704 esq Padre Henrique Helling', 'RICARDO SARDO', ''),
  ('SALASeBARRACOES', 'SALA', '', '5.500 + 120', 'CENTRO', '620', 'S/C', 'Armando Luiz Arrosi, 1003 - REF 620', 'LOIVA JOHANNS', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 5.500,00', 'CENTRO', '61', 'S/C', 'Maripa esq Independencia, 5433 - Centro', 'KARIN FUCK WELTER', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 5.900,00', 'CENTRO', '2864', '8G', 'Almirante Barroso 1775 Sala Lotérica, Centro', 'SANDRA FEIL', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 6.000,00', 'CENTRO', '2385', '7H', 'SANTOS DUMONT, 2988', 'DAYRO GENNARI', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 7.900,00', 'CENTRO', '2696', 'TAIPAS', 'Raimundo Leonardi 1605, sala 202', 'TAIPAS EMPREENDIMENTOS', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 8.000,00', 'CENTRO', '1016', 'S/C', 'ARMANDO LUIZ ARROSI, 790, SALA 01', 'ARIANE MASSAROLI', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 8.500,00', 'JARDIM LA SALLE', '3009', '8B', 'BENTO MUNHOZ DA ROCHA NETO, 3026', 'EVERSON', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 8.800,00', 'CENTRO', '2704', 'S/C', 'SANTOS DUMONT, 1873', 'TAIPAS EMPREENDIMENTOS', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 12.000,00', 'CENTRO', '1998', 'S/C', 'TIRADENTES, 1002, SALA SUPERIOR', 'JOAO ROBERTO WINNIKES', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 13.991,00', 'CENTRO', '2838', 'S/C', 'ALMIRANTE BARROSO, 2744 CENTRO', 'ANDRE LUIZ SMANIOTTO ', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 18.000,00', 'CENTRO', '3016', 'S/C', 'Maripa 5625 Sala, Centro - REF 3016', 'VALMOR ROMAN', ''),
  ('SALASeBARRACOES', 'SALA', '', 'R$ 23.000,00', 'CENTRO', '2954', 'S/C', 'MARIPA, 4713', 'NICOLAS DIEGO MULLER', '')
)
insert into public.property_catalog (
  sheet_name, tipo_imovel, placa, valor, bairro, referencia,
  chaveiro, endereco, proprietario, taxas
)
select
  s.sheet_name, s.tipo_imovel, s.placa, s.valor, s.bairro, s.referencia,
  s.chaveiro, s.endereco, s.proprietario, s.taxas
from seed s
where not exists (
  select 1
  from public.property_catalog current_property
  where current_property.sheet_name = s.sheet_name
    and lower(trim(current_property.endereco)) = lower(trim(s.endereco))
);

with seed (categoria, gaveta, coluna, quantidade, enderecos) as (
values
  ('CONDOMÍNIOS', '1', 'A', 2, 'ALMIRANTE BARROSO, 2258 (WALMIR GRANDE)
GUARANI, 2210 (GRADISKI)'),
  ('CONDOMÍNIOS', '1', 'B', 2, 'MARIPA ESQ C BARAO DO RIO BRANCO
SARANDI, 344 (AQUAFIBRAS)'),
  ('CONDOMÍNIOS', '1', 'C', 2, 'SARANDI, 684 (DLF ED PATRICIA)
ANGELO GIACHINI, 341 (MONTEIRO)'),
  ('CONDOMÍNIOS', '1', 'D', 2, 'PARIGOT DE SOUZA, 4253 COND
LEONIR GIARETTA, 626 (LOCATELLI)'),
  ('CONDOMÍNIOS', '1', 'E', 2, 'AUGUSTO FORMIGHIERI, 453 (ALUDEX)
HENRIQUE POSSAN'),
  ('CONDOMÍNIOS', '1', 'F', 2, 'VICTOR HUGO, 403 PORTAO
DANIEL NARDI, 86'),
  ('CONDOMÍNIOS', '1', 'G', 2, 'SANTOS DUMONT, 2060, PORTAO SERVIÇO
BEIJA FLOR, 45, BLOCO A-B (DIELGA)'),
  ('CONDOMÍNIOS', '1', 'H', 2, 'XV DE NOVEMBRO, 692 (MARCIA STOFFEL)
MARIA JOSE NOGUEIRA, 180'),
  ('CONDOMÍNIOS', '1', 'I', 1, 'CRISSIUMAL, 3080, SOBRADOS DELFINO'),
  ('RESERVADOS', '2', 'D', 1, 'GARIBALDI, 90, JARDIM PAULISTA'),
  ('APARTAMENTO', '3', 'A', 1, 'SAO FRANCISCO FALSO, 31, JARDIM PAULISTA'),
  ('APARTAMENTO', '3', 'B', 1, 'TREZE DE ABRIL, 1127, AP 201'),
  ('APARTAMENTO', '3', 'C', 1, 'Romeu Alfredo Markus 1862, ap 608, Bloco 01'),
  ('APARTAMENTO', '3', 'D', 1, 'Nossa Senhora da Luz 212, ap 09, Jardim Santa Maria - REF 3064'),
  ('APARTAMENTO', '3', 'E', 1, 'PEDRO ALVARES CABRAL, 2330, AP 108'),
  ('APARTAMENTO', '3', 'F', 1, 'Santo Campagnolo, 2178, AP 32, VILA INDUSTRIAL'),
  ('APARTAMENTO', '3', 'G', 1, 'PASTOR UWE GREGGERSEN, 831, AP 32, BLOCO 01'),
  ('APARTAMENTO', '3', 'H', 1, 'BARAO DO RIO BRANCO, 1645, AP 21'),
  ('APARTAMENTO', '3', 'I', 1, 'PINHAL, 181, AP 02, VILA PIONEIRA'),
  ('', '4', 'A', 2, 'ANGELO GIACHINI, 341, AP 12
Joao Pedro Bordignon, 698, ap. 04'),
  ('', '4', 'B', 1, 'LEONIR GIARETTA, 626, AP 04'),
  ('', '4', 'C', 1, 'ALMIRANTE BARROSO, 3536, VILA INDUSTRIAL'),
  ('', '4', 'D', 1, 'SANTOS DUMONT, 3884, AP 203'),
  ('', '4', 'E', 2, 'RUA DA LIBERDADE, 1684, AP 1303
DA LIBERDADE, 1684, LIVING, AP 1102'),
  ('', '4', 'F', 1, 'LEDOINO JOSE BIAVATTI, 1816, AP 204'),
  ('', '4', 'G', 1, 'Washington Luiz 308, ap 404, Jd. Pancera - REF 3053'),
  ('', '4', 'H', 1, 'Endereço não informado na planilha'),
  ('', '4', 'I', 1, 'São Paulo 55, ap 01, jardim Porto Alegre'),
  ('CASA', '5', 'A', 1, 'GENERAL ALCIDES ETCHEGOYEN, 745, JARDIM LA SALLE'),
  ('CASA', '5', 'B', 1, 'EPITACIO, 170, CENTRO'),
  ('CASA', '5', 'C', 1, 'SANTO ANGELO, 568'),
  ('CASA', '5', 'D', 1, 'VINICIUS DE MORAES, 632, JARDIM PANCERA'),
  ('CASA', '5', 'E', 1, 'Aparecida Lopes Castilho, 527, Panorama ii'),
  ('CASA', '5', 'G', 1, 'TEREZA BARBIERI, 254'),
  ('CASA', '5', 'H', 1, 'LAURO ECKSTEIN, 70, JARDIM EUROPA'),
  ('CASA', '5', 'I', 1, 'ANTONIO GAFFURI, 577, JARDIM ANAPOLIS'),
  ('', '6', 'A', 1, 'Coroa do Norte, 440'),
  ('', '6', 'B', 1, 'Bom Pastor, 1412, Jd Pancera - REF 3057'),
  ('', '6', 'C', 1, 'Padre Lino Beal, 694 (Frente)'),
  ('', '6', 'D', 1, 'RUA CUBA, 141'),
  ('', '6', 'E', 1, 'Josefina Reffatti, 8716 - REF 1097'),
  ('', '6', 'G', 1, 'BOM PASTOR, 1241'),
  ('', '6', 'I', 1, 'Arduino Eugenio Donin, 478'),
  ('SALA COMERCIAL', '7', 'A', 2, 'Alemanha 199, Esq com rua França, Jd Bandeirantes
LARGO SAO VICENTE DE PAULO, 1401'),
  ('SALA COMERCIAL', '7', 'B', 2, 'AVENIDA PARIGOT DE SOUZA, N° 1022, SALA 03
PIRATINI, 1983, CHAVE CADEADO'),
  ('SALA COMERCIAL', '7', 'C', 2, 'Sarandi 1129, sala 2, centro
TIRADENTES, 1002, SALA TÉRREA'),
  ('SALA COMERCIAL', '7', 'D', 1, 'RAIMUNDO LEONARDI, 1676, SALA 03'),
  ('SALA COMERCIAL', '7', 'E', 1, 'PIRATINI, 1158'),
  ('SALA COMERCIAL', '7', 'F', 1, 'PINHAL, 181'),
  ('SALA COMERCIAL', '7', 'G', 1, 'GUARANI, 1393, SALA 403, CENTRO'),
  ('SALA COMERCIAL', '7', 'H', 1, 'PATO BRANCO, 21, JARDIM BRESSAN'),
  ('SALA COMERCIAL', '7', 'I', 1, 'RAIMUNDO LEONARDI, 1605, SALA 607, CENTRO'),
  ('', '8', 'A', 1, 'LARGO SAO VICENTE DE PAULO, 1333, SALA 86'),
  ('', '8', 'B', 1, 'BENTO MUNHOZ DA ROCHA NETO, 3026'),
  ('', '8', 'C', 1, 'MARIPA, 5321, SALA 02'),
  ('', '8', 'D', 1, 'Bento Munhoz da Rocha Neto, 2640, SALA 04 E 06, LA SALLE'),
  ('', '8', 'G', 1, 'Joao Pedro Bordigon, 698, Jd. Coopagro'),
  ('', '8', 'H', 1, 'Maripa 5058 esq. com Almirante Barroso 1775, Centro'),
  ('', '8', 'I', 1, 'SANTO CAMPAGNOLO, 1216, SALA 102, BLOCO A, VILA INDUSTRIAL')
)
insert into public.key_locations (categoria, gaveta, coluna, quantidade, enderecos)
select s.categoria, s.gaveta, s.coluna, s.quantidade, s.enderecos
from seed s
where not exists (
  select 1
  from public.key_locations current_key
  where trim(current_key.gaveta) = trim(s.gaveta)
    and current_key.coluna = s.coluna
);

commit;
