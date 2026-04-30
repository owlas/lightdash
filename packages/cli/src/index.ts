#!/usr/bin/env node
import { Command } from 'commander';
import { createInstallSkillsCommand } from './commands/installSkills';

const program = new Command();

program
    .name('lightdash')
    .description('Lightdash CLI - Manage your Lightdash project')
    .version('0.15.0');

program.addCommand(createInstallSkillsCommand());

program.parse(process.argv);
