# GP1 - HTML - And a Prototype Website
Class: CS301 – Internet Applications Development  
Instructor: Qian Mao    
Last Modified: 12/6/2024  
Authors: Whitworth CS Faculty

## Overview
The goal of this first group project is to create the __visual design__, the __assets__ (e.g. typically images and other media files), and the __web application file structure__ for a web based application that will (eventually) use JavaScript/CSS/HTML.  

For now, as a group decide if you want to make an educational tool, a promotional tool, a productivity tool, a game, etc. The main idea is that your tool must have a need for images, animation, etc. because we will be using it as a vehicle to learn JavaScript.

In the past, we have had students build animated games, that is fine, however, your group might want to make something else that requires animation/etc. You must however, build this from scratch, and not simply copy code from online examples or youtube videos. This must become your group's own creationg. I will be giving you example code I will share with you is for a side-scrolling, JavaScript based game. 

As a group, you must hold each other accountable for documenting any resources you used in construction of this project. If you use online code without citation it will trigger an academic honesty violation. 

Your group(s) will  construct this over the course of the next few days from scratch. For __GP1: Group Project 1__ your group *must not work on any of JavaScript code yet*, that will be designed later after we have covered JavaScript, and *after* you have designed your project. In this project your group must *focus on the design "ideas"* for the application and on how to create the main splash screen/welcome page for the website which will present your (animated) application to the world.


### Individual Grade Evaluation
| Part                                                            | Missing | Attempted | Average  | Good    |
|-----------------------------------------------------------------|---------|-----------|----------|---------|
| * Part 1: Group Brainstorming and Signed Group Expectation Doc    |   __(0) |  __(5)    | __(8)    |__(12.5) |
| Part 2: Individual Member did Whitgit Branches and Commits      |   __(0) |  __(5)    | __(8)    |__(12.5) |
| * Part 3: Participated in Group Review and Choice of Design       |   __(0) |  __(5)    | __(8)    |__(12.5) | 
| * Part 4: Collaborateed to Create the Image or other Assets       |   __(0) |  __(5)    | __(8)    |__(12.5) | 
| Part 5: Created Folder Structure correctly in their branch      |   __(0) |  __(5)    | __(8)    |__(12.5) |
| & Part 6: Group Created a Prototype Branch Website                |   __(0) |  __(9)    | __(18)    |__(25) |
| Total                                                           |         |           |          |         |

### Individual Reflection and Grade Assignment
| Part                                                            | Missing | Poor Eval | Good Eval |
|-----------------------------------------------------------------|---------|-----------|-----------|
| Part 7: Individuals Respond to Survey (graded by instructor)    |   __(0) |  __(6) | __(12.5)    |     

Note:  
* \* parts are evaluated by group members.  
* \& parts are evaluated by the entire class and the grades are shared by all group members.  
* Other parts are evaluated indivisually by the instructor.  

### General Requirements
For this project, the following requirements must be met:
* Neat clean HTML / CSS code that contains comments.
* Informative git commit messages.
* Working website that is attractive and makes good use of color and contrast.
* Clear documentation of any online resources used 

### Resources
* [Git Simple Guide](http://rogerdudler.github.io/git-guide/)

### Group Project Structure and Professionalism
As required in the real world, you will be assigned to a group for the final project. Thus professional conduct when interacting with others will be important. These first few randomly assigned group projects will allow you to meet and work with other people in the class. 


### Part 1: Group Brainstorming 
1. Connect with the other people in your group. As a group decide on a side scrolling app topic. Practice [rules of brainstorming](https://www.designkit.org/methods/28).
2. After spending time brainstorming ideas negotiate app ideas that you want to explore.
3. Talk about group expectations of each other. After the project is over, you will each evaluate one another with regards to the group expectations. 
4. Document your group's expectations of each other in a new file called __GroupExpectations.md__ file that you add to the project folder. Each of you should (one at a time), pull the group project, add your name to this file at the end of the file, and then push the project (with your name added to this file), back to Whitgit.


### Part 2: Individual Member Whitgit Branch Explorations / Prototypes
1. Now each group __individual__ must pull this project folder from the group's GP1 project repository to their own folder on their own local machine. 
2. After pulling this project folder, each individual should open this project folder in vscode. 
3. Next, open a *git-bash* terminal in vscode. 
4. Now, from the command line in the git-bash terminal, each individual will create a __new branch__ of the project named after their __whitworth_username__, (i.e. if I was on your team, my branch would be called qmao). To create a new branch at the git-bash (or mac terminal) command line type:
   ```
   git branch whitworth_username
   git checkout whitworth_username
   ```
5. Now, in vscode, any files you put in the project folder (or commit) will be committed to this __new branch__.  For example, to test this process, make a new file called __whitworth_username_README.md__ (i.e. the file I would make would be called: qmao_README.md), now, add this file to your branch (either from vscode or git bash terminal). To add it to your branch on whitgit, from the command line do the following commands:
   ```
   git checkout whitworth_username
   git add whitworth_username_README.md
   git commit -m "Added a new README file"
   git push origin whitworth_username
   ```

6. Each individual should now, within your own new branch, create a single HTML5 web page called __design.html__ this web page should NOT include any images. It should simply be a single HTML document, have a __title__ and a __detailed paragraph__ description of the side scrolling app you hope to design and implement. *This paragraph should be written indidually and not as a group!*
7. Each of you individually should now do the following: (a) checkout your branch, (b) add this file to your branch (c) commit this file to your branch repository, (d) push your branch changes to whitgit.
To do this steps, follow the instructions in step 5 given above. 
8. If you sync your branch to Whitgit it may ask if you want to create an upstream branch, if so, say yes.

### Part 3: Group Review and Choice of Design.html
1. As a group, review each of the different branches that are pushed to the whitgit group repository. Decide which branch your group wants to adopt for the main branch. 
2. The person who made the chosen __design.html__ should now do the following steps at the git command line (be sure to use the correct __whitworth_username__), to merge their changes into the main branch.
   
   ```
   git checkout main
   git pull
   git merge whitworth_username
   git push origin main
   ```
   Note: You can also merge a branch using vscode... you will have to choose which changes to keep if you have conflicts.

3. After this the desired changes have been merged and pushed, every other individual can simply pull the repository, and decide if they want to merge the most recent changes on the main branch into their individual branch. If they do wish to do this, the command sequence would be like this:
   
   ```
   git checkout main
   git pull
   git checkout whitworth_username
   git merge main
   ```

4. After this is done, each of your branches should be in sync with the main branch.
   

### Part 4: Collaborate to Create the Image and Other Content Assets
1. As a group, decide what information assets you need, (e.g. descriptions of the app, documentation, material for different pages of the app) 
2. Place these assets in the __doc__ subfolder of the __main branch__ for your project.
3. As a group, decide what image assets you want for your project.  NOTE: You must not use any copyrighted images from the internet as assets for your project!	You may however use assets that are free to use and modify that you find online (e.g. unsplash.com or other websites that have free assets). You MUST document any assets you have used in your Readme.md file!
4. Place the image assets you create into the __img__ subfolder of the __main branch__ for your project.
5. Create your assets.  If you are creating a side-scrolling game for your app, Use gimp 2 to draw a detailed scene for your animated project. The image created for the example website was roughly 3000 pixels wide and 550 pixels tall. You can see examples of these images here:
    * [A Scene Example png](https://whitgit.whitworth.edu/2024/jan/CS-301-1/in-class-examples/gp1_example_assets/-/blob/main/img/Coyote_jump_right.gif)
6.	(Do this if you are making a side-scrolling game) use gimp 2 to split the scene into 3 layers. We will add more layers later. Make sure that the front two layers have transparent backgrounds:
    * [Front Layer png](https://whitgit.whitworth.edu/2024/jan/CS-301-1/in-class-examples/gp1_example_assets/-/blob/main/img/DesertBackground_front.png)
    * [Mid Layer png](https://whitgit.whitworth.edu/2024/jan/CS-301-1/in-class-examples/gp1_example_assets/-/blob/main/img/DesertBackground_mid.png)
    * [Background Layer png](https://whitgit.whitworth.edu/2024/jan/CS-301-1/in-class-examples/gp1_example_assets/-/blob/main/img/DesertBackground_back.png)
7.	Draw a character (or some other asset) that you want to animate later:
    * [Character Example png](https://whitgit.whitworth.edu/2024/jan/CS-301-1/in-class-examples/gp1_example_assets/-/blob/main/img/Coyote.png)


### Part 5: Folder Structure: Web Page Structure

1. Each individual should create the __app__ project folder structure as shown below in their personal __whitworth_username__ branch
2. Name the three subfolders as shown: __img__, __css__ and __js__.
3. Move the HTML file __design.html__ to __app__ project subfolder as shown.
4. Move all the image assets to the __img__ subfolder.
5. Each individual should create a __resources.html__ file. This should have links to any resources that the individual used during development of their website.
6. Each individual should create a webpage called __index.html__ and place it in the __app__ subfolder as shown here.
   * Eventually (one of these) will become the main webpage for your side-scrolling app.  
   * Pretend you have already made the app. Design the website to include images and links to the __design.html__ page and the __resources.html__ page. 
   * Try make the layout look good. Use a good choice of colors and text.  Try to use web color resoures to help you design this.
7.  You must put a __Readme.md__ in both the __css__ and __js__ sub-folders as shown below so that git will commit the folder structure. Git will not commit empty folders!
8.  Evaluate and critique your own work. 
```
app/
│   Readme.md
│   index.html
│   design.html
│      
└───doc/ 
│   Documentatation of resources used and other documentation needed for the project
│   resources.html
│   ...
│
└───img/
│   │   Readme.md - A readme file that says "This folder will contain image assets for the app."
│   │   font_layer.png
│   │   mid_layer.png
│   │   back_layer.png
│   │   character.png (or gif)
│   │   ...
│
└───css/
│   │   Readme.md - A readme file that says "This folder will contain CSS assets for the app."
│   │   ...
│   
└───js/
    │  Readme.md - A reame file that contains "This folder will contain JavaScript assets for the app."
    │  ...
```

### Part 6: Group Evaluates and Creates a Prototype Branch Website

1. Read through these resources (and others you might find!)
   
   * [9 Principles of Good Web Design](https://www.feelingpeaky.com/9-principles-of-good-web-design/)
   * [How to Critique Your Own Website](https://thedesignspace.co/how-to-critique-your-own-website/)
   * [How to Design a Marketing Strategy](https://www.entrepreneur.com/article/225747)
   * [Google's HTML and CSS Style Guide](https://google.github.io/styleguide/htmlcssguide.html)

2. As a group, meet, evaluate and critique each other's branch websites. 
3. Discuss what features you want in your main website.
4. Assign responsibilities. Each group member must be responsible for one part of the main website. This will require testing within each individual branch and then merging into the main branch.
5. The class as a whole will critiquing each group's website later when the final website is created. 

### Part 7: Group Fills Out the Project Response Form
1. I will email the class a link to a microsoft form.

2. In this form you will evaluated (and evaluate), each of your fellow group member's contributions to the group prototype project, based on 
    a. How they conformed to the group contract (and expectations) 
    b. Their individual contribution to the group project as a whole (don't forget about the many ways members contribute besides just code!)
    c. Accuracy in following instructions
    d. The form will look similar to the assessment portion of this document.
    e. You will also assign a grade to yourself.
