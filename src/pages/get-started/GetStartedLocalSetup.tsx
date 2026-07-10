import { Link } from 'react-router-dom';
import { CodeBlock } from '../../components/CodeBlock';
import { GITHUB_REPO } from '../../config/brand';

export function GetStartedLocalSetup() {
  return (
    <section className="get-started-section get-started-section--local">
      <h2>Coding challenges on your computer</h2>
      <p className="get-started-section-intro">
        The sections below are only if you want to run and edit code locally. Skip them if you are only studying
        in the browser for now.
      </p>

      <div className="get-started-install-block">
        <h3>What you need to install</h3>
        <p>Install once. Pick the notes for your operating system.</p>

        <h4 className="get-started-install-sub">Node.js 20+</h4>
        <p>
          <a href="https://nodejs.org/" target="_blank" rel="noopener noreferrer">
            Download Node.js
          </a>{' '}
          (LTS) or use a version manager like <strong>fnm</strong> / <strong>nvm</strong>.
        </p>
        <p className="get-started-install-note">
          <strong>Windows (terminal):</strong>
        </p>
        <CodeBlock code="winget install OpenJS.NodeJS.LTS -e" />
        <p className="get-started-install-note">
          <strong>Mac (terminal):</strong>
        </p>
        <CodeBlock code="brew install node@22" />

        <h4 className="get-started-install-sub">Package manager</h4>
        <p>
          Use <strong>npm</strong> (ships with Node), <strong>pnpm</strong>, or <strong>Bun</strong>.{' '}
          <a href="https://pnpm.io/" target="_blank" rel="noopener noreferrer">
            pnpm docs
          </a>
        </p>
        <CodeBlock code="npm install -g pnpm" />

        <h4 className="get-started-install-sub">Cursor (recommended editor)</h4>
        <p>
          <a href="https://cursor.com/" target="_blank" rel="noopener noreferrer">
            Download Cursor
          </a>{' '}
          — includes AI Chat and Agent to help while you code.
        </p>
        <CodeBlock code="winget install Anysphere.Cursor -e" />
      </div>

      <div className="get-started-install-block">
        <h3>Create a practice project</h3>
        <p>In a folder on your machine (not inside this repo unless you cloned it):</p>
        <CodeBlock
          code={`mkdir node-practice && cd node-practice
npm init -y
npm pkg set type=module
npm install -D typescript tsx vitest @types/node
npx tsc --init`}
        />
        <p>
          Or clone{' '}
          <a href={GITHUB_REPO} target="_blank" rel="noopener noreferrer">
            nodejs-teacher
          </a>{' '}
          and use the generated challenge folders under <code>challenges/</code>.
        </p>
      </div>

      <div className="get-started-install-block">
        <h3>Workflow for each challenge</h3>
        <ol className="get-started-steps">
          <li>
            On NodeTeacher: <Link to="/challenges">pick a challenge</Link> and read the problem here.
          </li>
          <li>
            In your editor: create the files described in the challenge (often under <code>src/</code> or{' '}
            <code>tests/</code>).
          </li>
          <li>
            Run tests: <code>npx vitest run</code> or <code>node --watch</code> while iterating.
          </li>
          <li>
            Back on NodeTeacher: check off <strong>Acceptance criteria</strong> when done (saved in this
            browser).
          </li>
        </ol>
        <p className="get-started-install-note">
          NodeTeacher in the browser is separate from your local project — use it to read requirements and
          verify your work; avoid opening solutions too early.
        </p>
      </div>
    </section>
  );
}
