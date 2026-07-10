a)State es la memoria interna de un componente. El propio componente es dueño de esta información y puede cambiarla. Cuando el estado cambia, React actualiza la pantalla.

Props: Son los datos que un componente "padre" le envía a un componente "hijo" (como si fueran los argumentos que le pasas a una función). Son de solo lectura, es decir, el componente hijo no puede modificarlos.

b) Porque la key es como la matrícula o el número de identificación único de cada elemento para React. Le sirve para rastrear exactamente qué elementos de la lista se agregaron, cambiaron o se borraron. Sin la key, React se pierde y vuelve a dibujar toda la lista desde cero, lo cual hace que la aplicación sea lenta y pueda tener errores extraños al actualizar la pantalla.

c) La función useState sirve para crear una variable que el componente pueda recordar y que React se quede "vigilando", nos da dos cosas: el valor actual y una función para modificarlo. Cuando modificas ese valor, React sabe que tiene que volver a dibujar ese pedazo de la pantalla con la nueva información.

En mi super app: Usé en el componente ListaTareas al escribir const [completado, setCompletado] = useState(false), lo que me sirvió para guardar el dato de si las tareas estaban listas o no. Al presionar el botón, usamos setCompletado para cambiar ese valor, lo que automáticamente actualizó la pantalla para tachar el texto y poner el icono de la palomita verde.

d) https://leonardomartinezz.github.io/t3_act5_react/