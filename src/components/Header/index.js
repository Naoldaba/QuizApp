import React, { useState } from 'react';
import { Menu, Button } from 'semantic-ui-react';

import { useTheme } from '../../contexts/ThemeContext';

const Header = () => {
  const { isDark, toggleTheme } = useTheme();
  const [promptEvent, setPromptEvent] = useState(null);
  const [appAccepted, setAppAccepted] = useState(false);

  let isAppInstalled = false;

  if (window.matchMedia('(display-mode: standalone)').matches || appAccepted) {
    isAppInstalled = true;
  }

  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    setPromptEvent(e);
  });

  const installApp = () => {
    promptEvent.prompt();
    promptEvent.userChoice.then(result => {
      if (result.outcome === 'accepted') {
        setAppAccepted(true);
        console.log('User accepted the A2HS prompt');
      } else {
        console.log('User dismissed the A2HS prompt');
      }
    });
  };

  return (
    <Menu stackable inverted>
      <Menu.Item header>
        <h1>QuizApp</h1>
      </Menu.Item>
      <Menu.Menu position="right">
        {promptEvent && !isAppInstalled && (
          <Menu.Item>
            <Button
              color="teal"
              icon="download"
              labelPosition="left"
              content="Install App"
              onClick={installApp}
            />
          </Menu.Item>
        )}
        <Menu.Item>
          <Button
            basic
            inverted
            icon={isDark ? 'sun' : 'moon'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label={
              isDark ? 'Switch to light mode' : 'Switch to dark mode'
            }
            onClick={toggleTheme}
          />
        </Menu.Item>
      </Menu.Menu>
    </Menu>
  );
};

export default Header;
