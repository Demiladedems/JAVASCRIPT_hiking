### Directions - Create the Design Document: Design.md
1.	As a group, identify the main objects for your app. List them.
2.	What properties and methods will each object need? Do not write code yet. Design a psuedo UML diagram, like I have illustrated below, for each object. Identify the properties ( key : variable value) pairs and the methods ( key : anonymous function value) pairs. Use the Coyote object as an example. Put this in a file called Design.md and save it in your repository folder. Your class diagram (in the Design.md file) should look like this:

| aapObjectName - short description of purpose                                       |
|------------------------------------------------------------------------------------|
| property_name_1  :  property_type_1 ( short description of property 1 )            |
| property_name_2  :  property_type_2 ( short description of property 2 )            |
| ...  :  ...                                                                        |
| method_name_1  :  anonymous function ( short description purpose of the method 1 ) |
| method_name_2  :  anonymous function ( short description purpose of the method 2 ) |
| ...  :  ...                                                                        |

3.	Design a rough outline for the main controller script flow diagram for your app.  
    Do not write code yet. Make a picture/drawing called ControllerDesign.png and put a copy in your repository folder. 
4. Identify the tasks do you want your main controller script to do? Here are ideas for controller scripts:
 - Initialization / setup
 - Register any required callback function(s)
 - Register any event handler function(s)
 - What else?



| Hiker - the character you will play as and control                                 |
|------------------------------------------------------------------------------------|
| numPlatforms     :  int    ( keeps track of num of platforms they have jumped to ) |
| ...  :  ...                                                                        |
| jump            :  anonymous function ( causes hiker to jump on screen )           |
| moveBackground  :  anonymous function ( moves the background layers when jumping ) |
| ...  :  ...                                                                        |


| background - the layers other than hiker                                           |
|------------------------------------------------------------------------------------|
| position         :  array  ( keeps track of where all three layers are on screen ) |
| property_name_2  :  property_type_2 ( short description of property 2 )            |
| ...  :  ...                                                                        |
| move           :  anonymous function ( short description purpose of the method 1 ) |
| method_name_2  :  anonymous function ( short description purpose of the method 2 ) |
| ...  :  ...                                                                        |

