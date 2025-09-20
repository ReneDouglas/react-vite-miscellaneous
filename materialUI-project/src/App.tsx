import Box from '@mui/material/Box'
import Sidebar from './components/sidebar'
import InboxContent from './components/content/inbox-content'
import StarredContent from './components/content/starred-content'
import BasicTable from './components/data-table'
import { useState } from 'react'
import Typography from '@mui/material/Typography'
import CssBaseline from '@mui/material/CssBaseline'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'

const drawerWidth = 240;

function App() {
  const [selectedContent, setSelectedContent] = useState('Inbox');

  const handleMenuItemClick = (text: string) => {
      setSelectedContent(text);
  };

  const renderContent = () => {
    switch (selectedContent) {
      case 'Inbox':
        return <InboxContent />
      case 'Starred':
        return <StarredContent />
      case 'Table':
        return <BasicTable />
      default:
        return <Typography>Selecione um item do menu.</Typography>;
    }
  }
  
  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{ width: `calc(100% - ${drawerWidth}px)`, ml: `${drawerWidth}px` }}
      >
        <Toolbar>
          <Typography variant="h6" noWrap component="div">
            {/* O título agora é dinâmico, mostrando o item selecionado */}
            {selectedContent}
          </Typography>
        </Toolbar>
      </AppBar>

      <Sidebar onMenuItemClick={handleMenuItemClick} />

      <Box
        component="main"
        sx={{ flexGrow: 1, bgcolor: 'background.default', p: 3 }}
      >
        <Toolbar /> {/* Espaçador para o conteúdo não ficar sob a AppBar */}
        
        {/* Renderiza o conteúdo dinâmico aqui */}
        {renderContent()}

      </Box>
    </Box>
  )
}

export default App
