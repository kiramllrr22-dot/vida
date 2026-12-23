// liste de départ (identifiant spotify | titre | artiste). dès qu'elle est modifiée dans les coulisses, c'est la version de la base qui compte.
window.CANCIONES = `7ooHn9zq03kpUnbNHQ7MRE|Suave|Inazio
0JCWNidOgq6dAOXkpTK7Sf|Deja huella|Inazio
5rcnAHBclBs0OGV4rATEnR|fantasmas|HUMBE
1WH3iquIQXnSPwUzlROT8R|Quiéreme Mientras Se Pueda|Manuel Turizo
0LpEr3qpmDQ1gEabnsQlGC|La Distancia|Manuel Medrano
22D72L2NnJJkI5m1g3pXnj|Muchachitos|Juliana, HUMBE
4vj6sWvmBLMhoF8AWQSeHX|La Boda|Camilo
71t9GoojGIMZLySI6imKFY|Afuera Del Planeta|Manuel Medrano
1s3WD4gbNoEXHiuSTmAKaK|Catorce|Sebastián Romero
5pVJ3IlnpIorU44oXizzG5|orióN|Boza, ELENA ROSE
0EhmTBq33eARyOz3SIi4P2|En Otra Vida|Yami Safdie, Lasso
1YYfyJ2yCvGFCxwjsIqEK9|Khé?|Rauw Alejandro, Romeo Santos
2mRwodUOATBk5spcUsEidB|La Última Canción|Rels B
5XT6pcum5po3KqmQ9Rwg7Y|Rotos|Pole., mafalda cardenal
5i5lATzbEgJQHsSrkkFMud|si tiene que ser será.|mafalda cardenal
0XG0M7286ZdcOflyehbXmS|Vivo Por Ella|Andrea Bocelli, KAROL G
0PZUscW1i1Ipz1guGIMuhJ|el Alquimista|Joaquina
6NXPhNtKgDn7OJaLaELuSH|Salitre|Manuel Carrasco, Camilo
40Ne4Y9gf5fdZyy7WDZhQu|Los Domingos|Sebastian Yatra
2quYcQ34rPm5AtvpNCWDsg|En Un Sólo Dia|Morat
6xqik5ptBSW9d7gGDy9pAr|Pasajero|JEREMIAS
7J4y5loxw0dBpo6mozk5m8|Dolerá|gonzalo guitian
03IQHzYPsgHk5bFCsicIfi|Si Te Tuviera Aquí|Paolo Agamio
1MB8kTH7VKvAMfL9SHgJmG|Vagabundo|Sebastian Yatra, Manuel Turizo, Beéle
30zRVzH3FUvbtqYwLvd5fc|Vuelve|Danny Ocean
2pIIRKRwWSi1Sb29VYLOOa|Debí Suponerlo|Morat
7slBlaUuSCgADZBuTQDYBB|¿Cómo Pasó?|Ela Taubert
5IlLm20JXhKbMtsH20NblC|lo que hay x aquí|Rels B
30LBoQSk8gjcN0hWCWtdbF|Dembow|Danny Ocean
4WefXOf8I4gMjdj2kBJgkl|Patadas de Ahogado|LATIN MAFIA, HUMBE
5q86iSKkBtOoNkdgEDY5WV|VISTA AL MAR|Quevedo
0yaEBGYkSfJHjJIeze82ve|Besos de esos|GREX
3BFh8rR6aMexy7ELu2UQy3|Manos Rotas|DELLAFUENTE, Morad
1UdzJEpgJxtuXAlCOvD4S0|Fuera del mercado|Danny Ocean
6n8CqMxK4RqmUrX6gsJseD|Una Vida Para Recordar|Piso 21, Myke Towers
6ebo7CQn4ILLGvXRmXHhQz|Miénteme|TINI, Maria Becerra
2UqQLAMQXNwXRqonG13b7p|Adiós|Sebastian Yatra
2HafqoJbgXdtjwCOvNEF14|Si No Estás|Íñigo Quintero
71iAechwVKGu26pahzFL0k|Cuando Nadie Ve|Morat
7M6CFruBrM5x7u0lTMtm6r|Cómo Te Atreves|Morat
6DO6RhWMkNezxS5PD44SJT|Quiero Que Vuelvas|Alejandro Fernández
5d4c8iRSAguL5UYl2fMkvn|Te Esperaré|Jesús Adrián Romero
5adqS3stLaSPAEOszOnpXG|DUELE EL CORAZON|Enrique Iglesias, Wisin
0mlAOSILGRys2IbvyOT5VJ|Échame La Culpa|Luis Fonsi, Demi Lovato
0JcNysfWVWaMS7R6vzGB2k|Robarte un Beso|Carlos Vives, Sebastian Yatra
5BmPzGQctgm3XkNNZnkSKq|Color Pomelo|Cheti
3mlvmh76YzIOkUhmJlQodB|5 de la Tarde|Cheti, Paula Mirad
3AhG3jtSpnv8J12zbDsOBa|Golpe de Sueños (Barcelona)|Ciao Marina
2m49qCcVhhgOK55UUpwwnY|Me olvidé de lo bueno|Paul Alone
3RQ5s7sa6pTz4pY9KkGKmb|Golpe de Suerte|Cheti, Papus
4zbEItKoaRId1vRZkoO0Uh|Imagínate|Danny Ocean, Kapo
1S0yKut4XZD1ai8TefQemv|búscame otra vez|Kevin Kaarl
0cubEBmB9wjsdBwXNFmzFy|Salir Con Vida|Morat, Feid
5pOBhos8Z2v3FGjUPMgUgI|Báilame|Danny Ocean
7MVIfkyzuUmQ716j8U7yGR|Rara Vez|Milo j, Taiu`.split('\n').map(l => { const [id, t, a] = l.split('|'); return { id, t, a }; });
