import { Button } from '../ui/button';
import { Moon, Sun } from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';

const BottomBar = () => {
  const { state, dispatch } = useAppContext();
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
      <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur px-3 py-2 rounded-full shadow border border-gray-200 dark:border-gray-700 flex items-center gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
          className="flex items-center gap-2"
        >
          {state.isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          {state.isDarkMode ? 'Light' : 'Dark'}
        </Button>
      </div>
    </div>
  );
};

export default BottomBar;
