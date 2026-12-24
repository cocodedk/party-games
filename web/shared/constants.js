// Every meaningful number and string, shared by the server and the browser.

export const ROOM_CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
export const ROOM_CODE_LENGTH = 4;

export const TEAM = { LEFT: 'left', RIGHT: 'right' };
export const TEAMS = [TEAM.LEFT, TEAM.RIGHT];
export const MAX_PER_TEAM = 4;

export const NAME_MAX = 16;

export const PLAYER_COLORS = [
  '#ff5a5f', '#ffb400', '#00c2a8', '#3d9bff',
  '#b26bff', '#ff7ac6', '#8bd450', '#ff8c42',
];

export const JOIN_ERROR = {
  NO_ROOM: 'no-room',
  TEAM_FULL: 'team-full',
  BAD_NAME: 'bad-name',
  BAD_TEAM: 'bad-team',
};

// WebSocket messages the server routes: { type, ...payload }.
export const MSG = {
  CREATE: 'create',
  CREATED: 'created',
  JOIN: 'join',
  JOINED: 'joined',
  ERROR: 'error',
  PLAYER: 'player',
  LEFT: 'left',
  INPUT: 'input',
  BUZZ: 'buzz',
  CLOSED: 'closed',
  HOST: 'host',
  ROLE: 'role',
  STATE: 'state',
  SETTINGS: 'settings',
  START: 'start',
  PAUSE: 'pause',
  RESUME: 'resume',
  END: 'end',
  AGAIN: 'again',
  LOBBY: 'lobby',
};
// Game-master commands, relayed to the screen only from the room's current game master.
export const MASTER_COMMANDS = [MSG.SETTINGS, MSG.START, MSG.PAUSE, MSG.RESUME, MSG.END, MSG.AGAIN, MSG.LOBBY];
export const MASTER_HOST = 'host'; // rooms.master() when a /host page is game master
export const HOST_ID_PREFIX = 'h'; // host ids, kept apart from the numeric phone ids

export const MESSAGE_MAX_BYTES = 1024;

export const DEFAULT_PORT = 8080;
export const LOCALHOST = 'localhost';
export const QR_PATH = '/qr.svg';
export const SITE_ROOT = 'dist';
export const HOST_PATH = '/host';
export const PAGES = { '/': 'index.html', '/screen': 'screen.html', [HOST_PATH]: 'host.html' };
export const PORT_ENV = 'PORT'; // npm start listens on this environment variable's port, else DEFAULT_PORT
export const CONTENT_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};
export const CONTENT_TYPE_BINARY = 'application/octet-stream';
export const HTTP_STATUS = { OK: 200, NOT_FOUND: 404 };

// Field in logical units (16:9); each team owns half of it.
export const FIELD_W = 16;
export const FIELD_H = 9;
export const GOAL_SHARE = 1 / 3; // the goal mouth's share of each end wall, centred; the rest of the wall bounces the ball
export const GOAL_TOP = FIELD_H * (1 - GOAL_SHARE) / 2;
export const GOAL_BOTTOM = FIELD_H - GOAL_TOP;

// Bat: a thick segment; angle 0 is vertical, positive turns clockwise on screen.
export const BAT_LENGTH = 1.4;
export const BAT_THICKNESS = 0.25;
export const BAT_EASE_MS = 80; // time to cover BAT_EASE_REACHED of the way to the target
export const BAT_EASE_REACHED = 0.95;
export const MS_PER_S = 1000;

// Ball and collisions. Speeds are field units per second.
export const BALL_RADIUS = 0.2;
export const BALL_MAX = 24;
export const BALL_HIT_SPEEDUP = 1.05; // speed factor per bat hit
export const BAT_SWING_SHARE = 0.5; // part of the bat's contact-point velocity added to the ball
export const BUMP_FREEZE_MS = 1000; // teammates that collide ignore their phones this long
export const BUMP_SEPARATE_TRIES = 16; // most push-apart rounds over all teammate pairs per substep
export const BUMP_SLACK = 1e-9; // teammates this little too close count as apart, else rounding keeps separating them forever
export const WALL_FREE_STEPS = 20; // bisection steps that slide a pinned ball along the wall out of a bat
export const EVENT = { WALL: 'wall', HIT: 'hit', GOAL: 'goal', BUMP: 'bump' };

// Pad: finger segments shorter than this (px) are jitter and do not turn the bat.
export const PAD_MIN_MOVE = 2;
export const TAP = { MS: 400, MOVE_PX: 12, DOUBLE_MS: 300, UPRIGHT: 0, FLAT: Math.PI / 2 }; // a touch this short and still is a tap; one starting DOUBLE_MS after a tap ends doubles it (Android's timings)

// Phone page.
export const ROOM_PARAM = 'room'; // ?room=CODE in the join link
export const WS_PATH = '/';
export const INPUT_PER_S = 60; // most input messages a phone sends per second
export const NET_EVENT = { OPEN: 'open', CLOSE: 'close' }; // socket events on() also reports
export const PHONE_TEXT = {
  JOIN: 'Join',
  JOINING: 'Joining…',
  TEAM: (label) => `${label} team`,
  SCREEN_LEFT: 'The game screen closed',
  GET_READY: 'Get ready',
  SCORE: (left, right) => `${left} – ${right}`,
  WAITING: 'Waiting for the game master',
  LESS: '−',
  MORE: '+',
  START: 'Start',
  PAUSE: 'Pause',
  RESUME: 'Resume',
  END: 'End game',
  AGAIN: 'Play again',
  LOBBY: 'Back to lobby',
  CONNECT: 'Connect',
  CONNECTING: 'Connecting…',
  ROOM: (code) => `Room ${code} · Game master`,
  DROPPED: 'Lost the connection to the game. Check that your phone is on the same Wi-Fi as the game.',
  ERROR: {
    [JOIN_ERROR.NO_ROOM]: 'No game uses that room code. Check the code on the game screen.',
    [JOIN_ERROR.TEAM_FULL]: 'That team is full. Pick the other team.',
    [JOIN_ERROR.BAD_NAME]: `Enter a name of 1 to ${NAME_MAX} characters.`,
    [JOIN_ERROR.BAD_TEAM]: 'Pick Left or Right.',
  },
};

// Screen page.
export const CANVAS_W_MAX = 1280; // canvas pixels, scaled up by the browser: a Raspberry Pi 4 cannot fill 1080p 60 times a second
export const TEAM_NAME = { [TEAM.LEFT]: 'Left team', [TEAM.RIGHT]: 'Right team' };
export const FIELD_COLOR = '#000';
export const LINE_COLOR = '#fff'; // field lines, ball and match text
export const LINE_WIDTH = 0.06; // field lines, in field units
export const MIDLINE_DASH = [0.3, 0.3]; // dash and gap, in field units
export const SCREEN_TEXT = {
  STARTING: 'Starting…',
  EMPTY_TEAM: 'Scan the code to join',
  LOST: 'Lost the connection to the game server. Reload this page.',
  HOST: (url) => `On a laptop? Run the game from ${url}`,
  PAUSED: 'Paused',
  WINS: (team) => `${TEAM_NAME[team]} wins`,
  DRAW: 'Draw',
  SOUND: 'Click or press OK for sound',
  SCORER: (name, goals, own) => `${name} ${goals}${own ? ' (own goal)' : ''}`,
  GOAL: (name, own) => (name ? `${own ? 'Own goal' : 'Goal'}! ${name}` : 'Goal!'), // with the goal fanfare; no name: nobody touched it
};
export const TEAM_COLOR = { [TEAM.LEFT]: '#4fc3f7', [TEAM.RIGHT]: '#ffb74d' }; // the winner line
export const BAT_NAME = { COLOR: '#000', SIZE: 0.7, FILL: 0.9 }; // the player's name on the bat: SIZE of its thickness, at most FILL of its length
export const BUMP_BLINK_MS = 100; // a frozen bat swaps to LINE_COLOR and back at this period
export const SCORE_POP = { MS: 600, GROW: 0.4 }; // a team's score grows by GROW of its size after a goal, shrinking back over MS
// WebAudio bleeps: per sound, notes of [frequency Hz, start s, length s].
export const SOUND_NAME = { HIT: 'hit', WALL: 'wall', GOAL: 'goal', WIN: 'win' };
export const EVENT_SOUND = { [EVENT.HIT]: SOUND_NAME.HIT, [EVENT.WALL]: SOUND_NAME.WALL }; // stepWorld events that bleep
export const UNLOCK_EVENTS = ['click', 'keydown']; // any click or remote key on the screen unlocks sound
export const SOUND = {
  [SOUND_NAME.HIT]: [[660, 0, 0.08]],
  [SOUND_NAME.WALL]: [[330, 0, 0.06]],
  [SOUND_NAME.GOAL]: [[523, 0, 0.2], [659, 0.15, 0.2], [784, 0.3, 0.2], [1047, 0.45, 0.35]],
  [SOUND_NAME.WIN]: [[523, 0, 0.25], [659, 0.25, 0.25], [784, 0.5, 0.25], [1047, 0.75, 0.25], [784, 1, 0.25], [1047, 1.25, 0.75]],
};
export const SOUND_WAVE = 'square';
export const SOUND_GAIN = 0.15; // peak volume of a note
export const SOUND_SILENT = 0.0001; // the envelope's floor (an exponential ramp cannot reach 0)
export const SERVE_SPEED = 7; // field units per second
export const SERVE_ANGLE_MAX = 0.4; // radians either side of straight across
export const BUMP_BUZZ_MS = 150; // phone vibration when its bat bumps a teammate
export const HUD = { // field units; LABEL_OUTLINE: per font size
  SCORE_Y: 0.9, SCORE_SIZE: 1.1, SCORE_GAP: 0.9, CLOCK_Y: 1.8, CLOCK_SIZE: 0.6,
  LABEL_SIZE: 1.3, COUNTDOWN_SIZE: 3, WINNER_SIZE: 1.5, LABEL_OUTLINE: 0.2,
  SCORERS_Y: 5.7, SCORERS_SIZE: 0.4, SCORERS_GAP: 0.45, GOAL_SIZE: 1, // the end screen's scorer lines; the goal's scorer
};
export const CLOCK_SECONDS_DIGITS = 2; // the clock shows m:ss

// Match rules (web/games/pong/match.js). Times in seconds.
export const PHASE = {
  LOBBY: 'lobby', COUNTDOWN: 'countdown', PLAYING: 'playing', GOAL: 'goal', PAUSED: 'paused', OVER: 'over',
};
export const MATCH_MODE = { TIME: 'time', SCORE: 'score' };
export const MATCH_RANGE = { [MATCH_MODE.TIME]: { min: 1, max: 10 }, [MATCH_MODE.SCORE]: { min: 1, max: 20 } }; // minutes, points
export const MATCH_DEFAULTS = { mode: MATCH_MODE.SCORE, value: 5 };
export const COUNTDOWN_S = 3;
export const GOAL_PAUSE_S = 1.5; // after a goal, before the next serve
export const MATCH_DT_MAX = 0.1; // longest step the match clock takes, so a stalled tab does not skip time
export const S_PER_MIN = 60;
export const CHANGE = { PHASE: 'phase', SERVE: 'serve' }; // step() changes: {type: PHASE, phase} / {type: SERVE, toward: team}
export const FIRST_SERVE_LEFT_BELOW = 0.5; // rng() below this serves first toward the left team
export const DRAW = 'draw'; // view().winner when a match ends level
export const MODE_TEXT = { [MATCH_MODE.TIME]: 'Time', [MATCH_MODE.SCORE]: 'Goals' }; // the phone's mode toggle
export const RULES_TEXT = { // the lobby's line for the chosen settings
  [MATCH_MODE.TIME]: (value) => `Play for ${value} ${value === 1 ? 'minute' : 'minutes'}`,
  [MATCH_MODE.SCORE]: (value) => `First to ${value} ${value === 1 ? 'goal' : 'goals'} wins`,
};
