export class Todolist {
      S_no: number;
      title: string;
      description: string;
      active: boolean;

      constructor(S_no: number, title: string, description: string, active: boolean) {
            this.S_no = S_no;
            this.title = title;
            this.description = description;
            this.active = active;
      }
}
