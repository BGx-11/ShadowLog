import { Arrow, Device } from './Marks';

const guides = {
  Windows: {
    steps: [
      [
        'Check installed apps',
        'On Windows 11, open Settings, then Apps and Installed apps. Look for ShadowLog. A missing entry doesn’t prove the device is clear.',
      ],
      [
        'Use Windows to uninstall',
        'If you recognise the entry and it’s safe to proceed, open its three-dot menu and select Uninstall. Follow the Windows prompts. The Windows package in the v4.0 GitHub release also includes Uninstaller.exe.',
      ],
      [
        'Check again',
        'Open Windows Security, then Virus & threat protection. Run a scan. If you can’t find or remove the app, ask a trusted technician for help.',
      ],
    ],
    url: 'https://support.microsoft.com/en-us/windows/apps/uninstall-or-remove-apps-and-programs-in-windows',
    label: 'Microsoft’s instructions',
  },
  Android: {
    steps: [
      [
        'Review installed apps',
        'Open Settings, then Apps and See all apps. Check for unfamiliar entries and review their permissions. Names and menus vary by device.',
      ],
      [
        'Use Android to uninstall',
        'If it’s safe and you recognise an unwanted app, open its App info screen and choose Uninstall. Confirm only after checking which app you selected.',
      ],
      [
        'Get help if removal is blocked',
        'If the app is missing, Uninstall is unavailable or you still suspect monitoring, use a trusted device to contact your phone manufacturer or a support professional.',
      ],
    ],
    url: 'https://support.google.com/googleplay/answer/13627402?hl=en',
    label: 'Google’s instructions',
  },
};

export default function Guide() {
  return (
    <div className="guide-content">
      <div className="selector" role="radiogroup" aria-label="Choose a device">
        {Object.keys(guides).map((name) => (
          <label key={name}>
            <input
              type="radio"
              id={name.toLowerCase()}
              name="platform"
              defaultChecked={name === 'Windows'}
              aria-controls={name.toLowerCase() + '-guide'}
            />
            <Device name={name} />
            {name}
          </label>
        ))}
      </div>
      {Object.entries(guides).map(([name, guide]) => (
        <div key={name} className="device-guide" id={name.toLowerCase() + '-guide'}>
          <h3 className="device-title">{name}</h3>
          <ol>
            {guide.steps.map(([heading, body]) => (
              <li key={heading}>
                <h3>{heading}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
          <a className="under" href={guide.url}>
            {guide.label}
            <Arrow />
          </a>
        </div>
      ))}
    </div>
  );
}
