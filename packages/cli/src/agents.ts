import path from 'path';
import os from 'os';

export type AgentType = 'claude' | 'cortex';

export interface AgentConfig {
    name: string;
    displayName: string;
    projectDir: string;
    userDir: string;
    globalDir: string;
}

const homeDir = os.homedir();

export const AGENT_CONFIGS: Record<AgentType, AgentConfig> = {
    claude: {
        name: 'claude',
        displayName: 'Claude Code',
        projectDir: '.claude/skills/',
        userDir: path.join(homeDir, '.claude', 'skills'),
        globalDir: path.join(homeDir, '.claude', 'skills'),
    },
    cortex: {
        name: 'cortex',
        displayName: 'Snowflake Cortex',
        projectDir: '.cortex/skills/',
        userDir: path.join(homeDir, '.snowflake', 'cortex', 'skills'),
        globalDir: path.join(homeDir, '.snowflake', 'cortex', 'skills'),
    },
};

export function getAgentConfig(agent: AgentType): AgentConfig {
    const config = AGENT_CONFIGS[agent];
    if (!config) {
        throw new Error(
            `Unknown agent: ${agent}. Supported agents: ${Object.keys(AGENT_CONFIGS).join(', ')}`,
        );
    }
    return config;
}

export function getSupportedAgents(): AgentType[] {
    return Object.keys(AGENT_CONFIGS) as AgentType[];
}
