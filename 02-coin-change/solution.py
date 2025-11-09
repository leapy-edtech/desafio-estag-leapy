#!/usr/bin/env python3
#solução.py

import json
import sys
'''
Foi utilizado Busca em Largura para encontrar o menor caminho dentro da árvore de opções de moedas

'''
def coin_change(moedas, montante):
    #Casos Base
    if montante < 0:
        return -1
    if montante == 0:
        return 0
    
    '''
    A fila funciona como uma lista de valores a serem buscados com o decorrer da recursão,
    começamos com o valor inicial (0 com 0 moedas) e a cada combinação nova encontrada a 
    adicionamos aqui para uma futura busca,
    Na tupla o primeiro valor indica a soma atual e o segundo valor o número de moedas para chegar
    nesta soma. Ex: (8,3) -> Valor 8 com o uso de 3 moedas
    '''
    fila = [(0,0)] 

    '''
    O índice serve para ajudar a percorrer a fila (poderia ter sido utilizado fila.pop(0), porém achei
    mais conveniente utilizar uma variável para a recorrência.
    '''

    indice = 0

    '''
    A variável visitado guarda conjuntos de valores que já foram inseridos na fila. Sua funcionalidade está
    para evitar repetições de resultados falhos já computados, assim evitando loops infinitos.
    '''
    visitados = {0} #Iniciamos com 0 pois é o caso base



    # O loop se mantém enquanto houver valores novos a serem buscados e testados na fila.
    while indice < len(fila):



        # Aqui buscamos o valor atual e o número de moedas a serem testadas para a rodada
        valor_atual, num_moedas_atual = fila[indice]
        indice += 1 #Aumento no índice para a futura recurssão


        # Neste loop é explorada a gama de moedas disponíveis para o valor atual, em busca do encontro do montante
        for moeda in moedas:

            #Soma do valor atual com a moeda do laço atual
            novo_valor = valor_atual + moeda

            # Verificação de resultado
            if novo_valor == montante:

                #Caso bem sucedido a moeda atual se encaixa perfeitamente, por isso é somado + 1 ao resultado.
                return num_moedas_atual + 1
            
            # Este condicional avalia se o valor ainda não finalizado é menor do que o monante e se ele já foi inserido na gama de visitados
            if novo_valor < montante and novo_valor not in visitados:

                #Caso positivo seu valor é guardado e inserido para a fila para testes futuros
                visitados.add(novo_valor)
                fila.append((novo_valor, num_moedas_atual + 1))
    
    # Caso a recursão não encontre nenhuma combinação possível a função retorna -1
    return -1





def main():
    try:
        #Ler todo o conteúdo do stdin e analisar como JSON
        input_data = json.load(sys.stdin)
        
        #Extrair os dados
        coins = input_data["coins"]
        amount = input_data["amount"]
        
        #Chamar a lógica principal (seu algoritmo)
        min_coins = coin_change(coins, amount)
        
        # Formatar a saída conforme o contrato
        output_data = {"minCoins": min_coins}
        
        # Escrever o JSON de saída no stdout
        json.dump(output_data, sys.stdout)
    
    except Exception as e:
        # Em caso de erro (ex: JSON mal formatado), é boa prática
        # escrever no stderr para não poluir a saída principal.
        print(f"Erro ao processar: {e}", file=sys.stderr)

# Garante que a função main() só seja executada quando o script for chamado
if __name__ == "__main__":
    main()