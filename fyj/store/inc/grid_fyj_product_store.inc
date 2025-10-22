Request.loadJS('/public/data/NodeDefine.js');
var storeNumrenderTask = function(val, metaData, record) {
    if(record){
        var store_id = record.get('fyj_product_store__fyj_store_id');
         var house_name = record.get('fyj_product_store__fyj_house_name');
         var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
         var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showStoreWater( \''+ store_id +'\')">'+ val +'</a>';
         return html;
    }else{
        return val;
    }
     
};



// cols  所有列  cols[i].field.name 列名
for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name.indexOf('_fyj_store_num') > 0 ) {
	   cols[i].col.renderer = storeNumrenderTask;
	}
}