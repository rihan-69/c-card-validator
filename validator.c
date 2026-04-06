#include <stdio.h>

int main(void)
{
    long card_numb = 0;
    long temp_holder = 0;
    int position = 0;
    int digit = 0;
    int sum_1 = 0;

    // Removed the "Number:" prompt so the output is clean for Node.js
    scanf("%ld", &card_numb);
    temp_holder = card_numb;

    // Luhn's algorithm
    while (temp_holder > 0)
    {
        digit = temp_holder % 10;
        if (position % 2 == 1)
        {
            digit = digit * 2;
            sum_1 += (digit / 10) + (digit % 10);
        }
        else
        {
            sum_1 += digit;
        }
        temp_holder = temp_holder / 10;
        position++;
    }

    // count length
    long temp_2 = card_numb;
    int length = 0;
    while (temp_2 > 0)
    {
        temp_2 = temp_2 / 10;
        length++;
    }

    // get first two digits
    long temp_3 = card_numb;
    while (temp_3 >= 100)
    {
        temp_3 = temp_3 / 10;
    }
    int first2_digit = temp_3;
    int first_digit = temp_3 / 10;

    // check card type
    if (sum_1 % 10 != 0)
    {
        printf("INVALID\n");
    }
    else if (length == 15 && (first2_digit == 34 || first2_digit == 37))
    {
        printf("AMEX\n");
    }
    else if (length == 16 && (first2_digit >= 51 && first2_digit <= 55))
    {
        printf("MASTERCARD\n");
    }
    else if ((length == 13 || length == 16) && first_digit == 4)
    {
        printf("VISA\n");
    }
    else
    {
        printf("INVALID\n");
    }
}
