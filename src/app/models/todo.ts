export interface Todo {
  id: number;
  text: string;
  done: boolean;
  createdAt: Date;
  selected: boolean;
  isEditing: boolean;
}
