import { useRef, useState } from "react";
import { View, DrawerLayoutAndroid, StatusBar, StyleSheet } from "react-native";
import Header from "./components/header";
import Button from "./components/button";
import Separator from "./components/separator";
import List from "./screens/list";
import Article from "./screens/article";

// Functional Component
const App = () => {
  // State Declaration
  const [page, setPage] = useState("list");

  // Ref Declaration
  const drawer = useRef(null);

  // Function to change page
  const changePage = (drawer, pageName) => {
    // Close Drawer
    drawer.current.closeDrawer();
    // Change state value
    setPage(pageName);
  };

  // Drawer Navigation View
  const navigationView = () => (
    <View style={styles.drawerContainer}>
      <Button text="List" onPress={() => changePage(drawer, "list")} />
      <Separator height={30} />
      <Button text="Article" onPress={() => changePage(drawer, "article")} />
      <Separator height={30} />
      <Button text="Close" onPress={() => drawer.current.closeDrawer()} />
    </View>
  );

  return (
    <DrawerLayoutAndroid
      ref={drawer}
      drawerWidth={300}
      drawerPosition="left"
      renderNavigationView={navigationView}
    >
      <StatusBar style="light" backgroundColor="#AA0002" />
      <View style={styles.mainContainer}>
        <Header drawer={drawer} />
        <View style={styles.contentContainer}>
          {page === "list" ? <List /> : page === "article" ? <Article /> : null}
        </View>
      </View>
    </DrawerLayoutAndroid>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  contentContainer: {
    flex: 1,
  },
  drawerContainer: {
    padding: 30,
    backgroundColor: "#222222",
    flex: 1,
  },
});

export default App;
