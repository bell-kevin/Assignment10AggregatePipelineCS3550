<a name="readme-top"></a>

# Assignment 10 - Aggregate pipeline


    Aggregation Pipeline - Use the aggregation pipeline to write the following queries.
        Find the number of employees that are associated with orders shipped to France or Brazil. (20)
        Find the company name and customer id of all the customers who ordered products with the name "Manjimup Dried Apples" or "Chang" ordered by the company name in ascending order. (20)
        Find the shipping country and the number of customers per each shipping country. (20)
        Find all the orders for which the total order amount is greater than 500. Just look into unit price and quantity to calculate the total order amount. Don't worry about the discount. (20)  Have a look at the rubric for hints. You can use these resources if you want to solve it.  (1) https://docs.mongodb.com/manual/reference/operator/aggregation/map/  (2) 

Links to an external site.https://docs.mongodb.com/manual/reference/operator/aggregation/unwind/ Links to an external site.

        Links to an external site.
    Update query
        For the orders shipped by "Federal Shipping", change the phone number of shipper "Federal Shipping" to "111-111-1111".  (20)
        For the orders shipped by "Federal Shipping", add a new field called "ContactName" with the value "John Doe".  (20)

Submission Instruction: 

    A10_first_last_aggr.txt file mentioning all the aggregate pipeline queries in a single document. OR A10_first_last_aggr.docx/pdf file showing the screenshot of all the aggregate queries.
    A10_first_last_update.txt or A10_first_last_update.pdf/docx file, just like submission instruction 1.  

Assignment 10: Aggregate pipeline and update		
Assignment 10: Aggregate pipeline and update
Criteria	Ratings	Pts
1.1.1 $match phase. $or by France or Brazil.
	
10 to >0 pts
Full Marks
0 pts
No Marks
	
/ 10 pts
1.1.2 Phase 2 is $group. Use of $sum to find count.
	
10 to >0 pts
Full Marks
0 pts
No Marks
	
/ 10 pts
1.2.1 $match phase, $or on Chang and Dried Apples
	
10 to >0 pts
Full Marks
0 pts
No Marks
	
/ 10 pts
1.2.2 $project phase, projection on company name and customer id.
	
10 to >0 pts
Full Marks
0 pts
No Marks
	
/ 10 pts
1.3.1 $group phase, group by ship country.
	
10 to >0 pts
Full Marks
0 pts
No Marks
	
/ 10 pts
1.3.2 Counting number of customers by ship country using $sum or $count.
	
10 to >0 pts
Full Marks
0 pts
No Marks
	
/ 10 pts
1.4.1 Use of $map, $unwind to grab the data to multiply unit price and quantity.
view longer description
	
10 to >0 pts
Full Marks
0 pts
No Marks
	
/ 10 pts
1.4.2 using $match phase to check if the toal is greater than 500 using $gt 500.
	
10 to >0 pts
Full Marks
0 pts
No Marks
	
/ 10 pts
2.1.1 Use of $match or just normal "find" to filter by shipper federal shipping.
	
5 to >0 pts
Full Marks
0 pts
No Marks
	
/ 5 pts
2.1.2. using $set or $addFields to add the additional phone number field.
	
10 to >0 pts
Full Marks
0 pts
No Marks
	
/ 10 pts
2.1.3 Use of update many to update all such records.
	
5 to >0 pts
Full Marks
0 pts
No Marks
	
/ 5 pts
2.2.1 Filtering by federal shipping using normal "find" or $match.
	
5 to >0 pts
Full Marks
0 pts
No Marks
	
/ 5 pts
2.2.2 Use of $set or $addFields to add the new field.
	
10 to >0 pts
Full Marks
0 pts
No Marks
	
/ 10 pts
2.2.3 use of updateMany to update all records.
	
5 to >0 pts
Full Marks
0 pts
No Marks
	
/ 5 pts
Total Points: 0

--------------------------------------------------------------------------------------------------------------------------
== We're Using GitHub Under Protest ==

This project is currently hosted on GitHub.  This is not ideal; GitHub is a
proprietary, trade-secret system that is not Free and Open Souce Software
(FOSS).  We are deeply concerned about using a proprietary system like GitHub
to develop our FOSS project. I have a [website](https://bellKevin.me) where the
project contributors are actively discussing how we can move away from GitHub
in the long term.  We urge you to read about the [Give up GitHub](https://GiveUpGitHub.org) campaign 
from [the Software Freedom Conservancy](https://sfconservancy.org) to understand some of the reasons why GitHub is not 
a good place to host FOSS projects.

If you are a contributor who personally has already quit using GitHub, please
email me at **bellKevin@pm.me** for how to send us contributions without
using GitHub directly.

Any use of this project's code by GitHub Copilot, past or present, is done
without our permission.  We do not consent to GitHub's use of this project's
code in Copilot.

![Logo of the GiveUpGitHub campaign](https://sfconservancy.org/img/GiveUpGitHub.png)

<p align="right">(<a href="#readme-top">back to top</a>)</p>
