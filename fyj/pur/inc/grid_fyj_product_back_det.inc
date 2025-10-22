config.initpage = function(gridNode){
    Request.loadJS('/public/data/RuleData.js');
		var grid = gridNode.page;
		var event = gridNode.event;
		//表格编辑后事件
		grid.on('afteredit', function(e) {
            if(e.field =='fyj_product_back_det__fyj_back_num' || e.field =='fyj_product_back_det__fyj_price'){
                var fyj_back_num = e.record.get('fyj_product_back_det__fyj_back_num')//退货数量
                var fyj_price = e.record.get('fyj_product_back_det__fyj_price')//单价
                console.log(fyj_back_num+":"+fyj_price);
                if(parseFloat(fyj_back_num)<=0){
                        JxHint.alert("退货数量填写有误");
                        e.record.set('fyj_product_back_det__fyj_back_num','');//退货数量
                        return false;
                    }else{
                        e.record.set('fyj_product_back_det__fyj_money',parseFloat(fyj_back_num)*parseFloat(fyj_price));
                    } 
            } 
		});
};