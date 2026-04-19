export default class Utils {
   static async getTodos() {
    const response = await fetch("http://jsonplaceholder.typicode.com/todos");
    const data = await response.json();
    return data;
  }
}