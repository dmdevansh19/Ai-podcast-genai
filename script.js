class PodcastScriptGenerator {
    constructor() {
        this.initializeElements();
        this.bindEvents();
        this.scriptTemplates = this.loadScriptTemplates();
    }

    initializeElements() {
        this.episodeTitle = document.getElementById('episodeTitle');
        this.episodeTopic = document.getElementById('episodeTopic');
        this.episodeLength = document.getElementById('episodeLength');
        this.podcastStyle = document.getElementById('podcastStyle');
        this.targetAudience = document.getElementById('targetAudience');
        this.keyPoints = document.getElementById('keyPoints');
        this.generateBtn = document.getElementById('generateScript');
        this.scriptOutput = document.getElementById('scriptOutput');
        this.copyBtn = document.getElementById('copyScript');
        this.downloadBtn = document.getElementById('downloadScript');
        this.clearBtn = document.getElementById('clearScript');
    }

    bindEvents() {
        this.generateBtn.addEventListener('click', () => this.generateScript());
        this.copyBtn.addEventListener('click', () => this.copyScript());
        this.downloadBtn.addEventListener('click', () => this.downloadScript());
        this.clearBtn.addEventListener('click', () => this.clearScript());
    }

    loadScriptTemplates() {
        return {
            conversational: {
                intro: "Welcome to [PODCAST_NAME], I'm [HOST_NAME] and today we're diving into {topic}. This is going to be a great conversation that I think you'll really enjoy.",
                structure: ["Introduction and welcome", "Guest introduction (if applicable)", "Main discussion points", "Q&A or audience interaction", "Key takeaways", "Closing thoughts"],
                transitions: ["That's a great point", "Let me ask you this", "I want to make sure I understand", "That brings up an interesting question", "Let's explore that further"],
                outro: "Thanks for joining us today. I hope you found this conversation as valuable as I did. Don't forget to subscribe and share this episode with someone who might benefit from it."
            },
            educational: {
                intro: "Welcome to [PODCAST_NAME]. I'm [HOST_NAME] and today we're going to learn about {topic}. By the end of this episode, you'll have actionable insights you can apply right away.",
                structure: ["Learning objectives", "Background and context", "Step-by-step breakdown", "Examples and case studies", "Common mistakes to avoid", "Action steps"],
                transitions: ["Now let's move to", "Here's what you need to know", "Let me break this down", "Here's an example", "The key takeaway is", "Let's practice this"],
                outro: "That wraps up our lesson on {topic}. Remember, knowledge is power, but action is what creates results. Take what you've learned today and put it into practice."
            },
            storytelling: {
                intro: "Welcome to [PODCAST_NAME]. I'm [HOST_NAME] and today I want to share a story with you about {topic}. It's a story that changed everything for me.",
                structure: ["Setting the scene", "Introducing the challenge", "The journey begins", "Rising action and complications", "The turning point", "Resolution and lessons learned"],
                transitions: ["But then something happened", "That's when I realized", "Looking back now", "The truth is", "What I learned from this", "Here's what happened next"],
                outro: "That's the story of how {topic} changed my life. Every story has a lesson, and I hope you found yours in this one. Thanks for listening."
            },
            news: {
                intro: "Welcome to [PODCAST_NAME]. I'm [HOST_NAME] and today we're covering the latest developments in {topic}. Let's get you up to speed on what's happening and why it matters.",
                structure: ["Headlines and breaking news", "Background and context", "Expert analysis", "Different perspectives", "Impact and implications", "What to watch for next"],
                transitions: ["Let's look at the facts", "Here's what experts are saying", "On the other hand", "The bottom line is", "Looking ahead", "Here's why this matters"],
                outro: "That's the latest on {topic}. Stay informed, stay engaged, and we'll see you next time with more breaking news and analysis."
            },
            comedy: {
                intro: "Welcome to [PODCAST_NAME]! I'm [HOST_NAME] and today we're going to have some fun talking about {topic}. Get ready to laugh, learn, and maybe question your life choices.",
                structure: ["Opening jokes and banter", "Main topic with humor", "Funny observations", "Comedic takes on serious points", "Audience interaction", "Closing comedy"],
                transitions: ["But seriously though", "Here's the funny thing", "You know what's hilarious", "Speaking of ridiculous", "This reminds me of", "Here's where it gets good"],
                outro: "That's all the comedy we have time for today. Remember, life is too short to be serious all the time. Thanks for laughing with me, and we'll do it again next time!"
            }
        };
    }

    generateScript() {
        if (!this.validateInputs()) {
            return;
        }

        this.showLoading();
        
        // Simulate AI processing time
        setTimeout(() => {
            const script = this.createScript();
            this.displayScript(script);
            this.hideLoading();
        }, 2000);
    }

    validateInputs() {
        const required = [this.episodeTitle, this.episodeTopic];
        let isValid = true;

        required.forEach(field => {
            if (!field.value.trim()) {
                this.showMessage(`${field.previousElementSibling.textContent} is required`, 'error');
                field.style.borderColor = '#e53e3e';
                isValid = false;
            } else {
                field.style.borderColor = '#e2e8f0';
            }
        });

        return isValid;
    }

    createScript() {
        const style = this.podcastStyle.value;
        const template = this.scriptTemplates[style];
        const length = parseInt(this.episodeLength.value);
        
        let script = `PODCAST EPISODE SCRIPT\n`;
        script += `"${this.episodeTitle.value}"\n`;
        script += `Target Length: ${length} minutes\n`;
        script += `Style: ${this.podcastStyle.options[this.podcastStyle.selectedIndex].text}\n`;
        script += `Target Audience: ${this.targetAudience.value || 'General audience'}\n`;
        script += `\n${'='.repeat(50)}\n\n`;

        // Introduction
        script += `🎬 INTRODUCTION (${Math.round(length * 0.1)} minutes)\n\n`;
        script += template.intro.replace('{topic}', this.episodeTopic.value) + '\n\n';

        // Key points section
        if (this.keyPoints.value.trim()) {
            script += `📋 KEY POINTS TO COVER:\n`;
            const points = this.keyPoints.value.split('\n').filter(point => point.trim());
            points.forEach((point, index) => {
                script += `${index + 1}. ${point.trim()}\n`;
            });
            script += '\n';
        }

        // Main content structure
        script += `🎯 MAIN CONTENT (${Math.round(length * 0.7)} minutes)\n\n`;
        template.structure.forEach((section, index) => {
            script += `${index + 1}. ${section}\n`;
            script += `   ${this.generateSectionContent(section, style, length)}\n\n`;
        });

        // Transitions
        script += `🔄 TRANSITION PHRASES:\n`;
        template.transitions.slice(0, 3).forEach(transition => {
            script += `• ${transition}\n`;
        });
        script += '\n';

        // Outro
        script += `🎬 OUTRO (${Math.round(length * 0.1)} minutes)\n\n`;
        script += template.outro.replace('{topic}', this.episodeTopic.value) + '\n\n';

        // Production notes
        script += `📝 PRODUCTION NOTES:\n`;
        script += `• Total estimated time: ${length} minutes\n`;
        script += `• Include intro/outro music\n`;
        script += `• Add sound effects where appropriate\n`;
        script += `• Consider adding background music for longer segments\n`;
        script += `• Prepare for potential interruptions or tangents\n\n`;

        script += `🎙️ HOSTING TIPS:\n`;
        script += `• Speak naturally and conversationally\n`;
        script += `• Use the transition phrases to maintain flow\n`;
        script += `• Engage with your audience through questions\n`;
        script += `• Keep energy levels consistent throughout\n`;
        script += `• End with a clear call to action\n`;

        return script;
    }

    generateSectionContent(section, style, length) {
        const contentMap = {
            'Introduction and welcome': 'Welcome listeners, introduce the topic, set expectations for the episode.',
            'Guest introduction (if applicable)': 'Introduce any guests, their background, and why they\'re here today.',
            'Main discussion points': 'Dive deep into the core topic, share insights, and provide value.',
            'Q&A or audience interaction': 'Address common questions, encourage listener engagement.',
            'Key takeaways': 'Summarize the most important points and actionable insights.',
            'Closing thoughts': 'Wrap up the episode, thank listeners, and preview next episode.',
            'Learning objectives': 'Clearly state what listeners will learn and accomplish.',
            'Background and context': 'Provide necessary context and history to understand the topic.',
            'Step-by-step breakdown': 'Break down complex concepts into manageable, actionable steps.',
            'Examples and case studies': 'Share real-world examples to illustrate key points.',
            'Common mistakes to avoid': 'Highlight pitfalls and how to avoid them.',
            'Action steps': 'Provide specific, actionable next steps for listeners.',
            'Setting the scene': 'Create the context and atmosphere for your story.',
            'Introducing the challenge': 'Present the main problem or conflict in your narrative.',
            'The journey begins': 'Describe how you started addressing the challenge.',
            'Rising action and complications': 'Share the obstacles and complications you faced.',
            'The turning point': 'Describe the moment everything changed.',
            'Resolution and lessons learned': 'Share how the story ended and what you learned.',
            'Headlines and breaking news': 'Present the latest developments and updates.',
            'Expert analysis': 'Provide professional insights and expert opinions.',
            'Different perspectives': 'Explore various viewpoints on the topic.',
            'Impact and implications': 'Discuss the consequences and broader effects.',
            'What to watch for next': 'Preview upcoming developments and trends.',
            'Opening jokes and banter': 'Start with humor to set a light tone.',
            'Main topic with humor': 'Address the serious topic with comedic elements.',
            'Funny observations': 'Share humorous insights and observations.',
            'Comedic takes on serious points': 'Find humor in serious aspects of the topic.',
            'Audience interaction': 'Engage listeners with humor and questions.',
            'Closing comedy': 'End with a memorable joke or humorous takeaway.'
        };

        return contentMap[section] || 'Develop this section based on your specific content and style.';
    }

    displayScript(script) {
        this.scriptOutput.innerHTML = `<pre>${script}</pre>`;
        this.showMessage('Script generated successfully!', 'success');
    }

    showLoading() {
        this.generateBtn.innerHTML = '<span class="loading"></span> Generating...';
        this.generateBtn.disabled = true;
    }

    hideLoading() {
        this.generateBtn.innerHTML = 'Generate Script';
        this.generateBtn.disabled = false;
    }

    showMessage(text, type) {
        const message = document.createElement('div');
        message.className = `message ${type}`;
        message.textContent = text;
        
        this.scriptOutput.parentNode.insertBefore(message, this.scriptOutput);
        
        setTimeout(() => {
            message.remove();
        }, 5000);
    }

    copyScript() {
        const scriptText = this.scriptOutput.textContent;
        if (scriptText && !scriptText.includes('Your generated script will appear here')) {
            navigator.clipboard.writeText(scriptText).then(() => {
                this.showMessage('Script copied to clipboard!', 'success');
            }).catch(() => {
                this.showMessage('Failed to copy script', 'error');
            });
        } else {
            this.showMessage('No script to copy', 'error');
        }
    }

    downloadScript() {
        const scriptText = this.scriptOutput.textContent;
        if (scriptText && !scriptText.includes('Your generated script will appear here')) {
            const blob = new Blob([scriptText], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `podcast-script-${this.episodeTitle.value || 'episode'}.txt`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            this.showMessage('Script downloaded successfully!', 'success');
        } else {
            this.showMessage('No script to download', 'error');
        }
    }

    clearScript() {
        this.scriptOutput.innerHTML = '<div class="placeholder"><p>Your generated script will appear here...</p></div>';
        this.showMessage('Script cleared', 'success');
    }
}

// Initialize the application when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PodcastScriptGenerator();
});
