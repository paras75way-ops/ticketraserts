import { app } from "./app";
import cookieParser from 'cookie-parser';
const PORT = 3000;

app.use(cookieParser());

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});