import { extendTheme, ThemeConfig  } from "@chakra-ui/react";

const cofig: ThemeConfig = {
    initialColorMode: "dark",
    useSystemColorMode: false,
};

const theme = extendTheme({ config: cofig });

export default theme;