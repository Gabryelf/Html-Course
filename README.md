
```python
player = "Serj"  #string
hp = 100         #int
is_alive = True  #bool
damage = 8

for step in range(100):
    if hp % 2 == 0:
        hp = hp - damage
        print(hp)
        if hp > 0:
            is_alive = True 
        else: 
            is_alive = False
            break


if is_alive:
    print(f"Герой {player} жив!")
else:
    print(f"Герой {player} мертв!")
```














# Идеи приложения

1 Отопление                           heat.html               Вонсуль Максим

2 Освещение light.html

3 Сценарии и режимы scenario.html

4 Уборка clearning.html

5 Воздух conditionary.html

6 Музыка music.html

7 Камеры security.html

8 Противопожарная faire.html

9 Жалюзи windows.html

10 Климат climate.html
