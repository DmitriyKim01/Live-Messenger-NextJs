import AuthForm from "@/components/custom/auth_form/form";
import { TabsComponent } from "@/components/custom/auth_form/tabs";

const Home = () => {
  return (
    <main className="flex justify-center items-center h-screen p-4"> 
      <TabsComponent/>
    </main>
  );
};

export default Home;
