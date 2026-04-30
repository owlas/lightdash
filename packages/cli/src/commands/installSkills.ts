import { Command } from 'commander';
import fs from 'fs-extra';
import path from 'path';
import chalk from 'chalk';
import ora from 'ora';
import { AgentType, getAgentConfig, getSupportedAgents } from '../agents';
import { getSkillsForAgent } from '../skills';

export type InstallScope = 'project' | 'user' | 'global';

interface InstallSkillsOptions {
    agent: AgentType;
    global?: boolean;
    user?: boolean;
}

function getTargetDirectory(
    agent: AgentType,
    scope: InstallScope,
): string {
    const config = getAgentConfig(agent);

    switch (scope) {
        case 'global':
            return config.globalDir;
        case 'user':
            return config.userDir;
        case 'project':
        default:
            return path.join(process.cwd(), config.projectDir);
    }
}

async function installSkillsToDirectory(
    targetDir: string,
    agent: AgentType,
): Promise<number> {
    const skills = getSkillsForAgent(agent);

    await fs.ensureDir(targetDir);

    let installedCount = 0;
    for (const skill of skills) {
        const skillPath = path.join(targetDir, skill.filename);
        await fs.writeFile(skillPath, skill.content, 'utf-8');
        installedCount++;
    }

    return installedCount;
}

export async function runInstallSkills(
    options: InstallSkillsOptions,
): Promise<void> {
    const { agent, global: isGlobal, user: isUser } = options;

    const scope: InstallScope = isGlobal ? 'global' : isUser ? 'user' : 'project';
    const targetDir = getTargetDirectory(agent, scope);
    const config = getAgentConfig(agent);

    const spinner = ora(
        `Installing Lightdash skills for ${config.displayName}...`,
    ).start();

    try {
        const count = await installSkillsToDirectory(targetDir, agent);

        spinner.succeed(
            chalk.green(
                `Installed ${count} skill${count !== 1 ? 's' : ''} for ${config.displayName} to ${targetDir}`,
            ),
        );

        console.log('');
        console.log(chalk.dim('Skills installed:'));
        const skills = getSkillsForAgent(agent);
        for (const skill of skills) {
            console.log(chalk.dim(`  - ${skill.name}`));
        }
        console.log('');
        console.log(
            chalk.cyan(
                `You can now use Lightdash skills with ${config.displayName}!`,
            ),
        );
    } catch (error) {
        spinner.fail(chalk.red('Failed to install skills'));
        throw error;
    }
}

export function createInstallSkillsCommand(): Command {
    const supportedAgents = getSupportedAgents();

    return new Command('install-skills')
        .description('Install Lightdash skills for an AI coding agent')
        .requiredOption(
            '--agent <agent>',
            `The AI agent to install skills for (${supportedAgents.join(', ')})`,
        )
        .option(
            '--global',
            'Install skills globally (available to all projects)',
            false,
        )
        .option(
            '--user',
            'Install skills to user directory',
            false,
        )
        .action(async (options: InstallSkillsOptions) => {
            const supportedAgentsList = getSupportedAgents();
            if (!supportedAgentsList.includes(options.agent)) {
                console.error(
                    chalk.red(
                        `Error: Unknown agent "${options.agent}". Supported agents: ${supportedAgentsList.join(', ')}`,
                    ),
                );
                process.exit(1);
            }

            if (options.global && options.user) {
                console.error(
                    chalk.red(
                        'Error: Cannot use both --global and --user flags. Choose one.',
                    ),
                );
                process.exit(1);
            }

            await runInstallSkills(options);
        });
}
