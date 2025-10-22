var storeNumrenderTask = function(val, metaData, record) {
     var fyj_borrow_id = record.get('fyj_product_borrow_det__fyj_borrow_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showProductBorrow( \''+ fyj_borrow_id +'\')">'+ val +'</a>';
     return html;
};

// cols  所有列  cols[i].field.name 列名
for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_product_borrow__fyj_borrow_code' ) {
	   cols[i].col.renderer = storeNumrenderTask;
	}
}

config.eventcfg = {
    createReturn: function(){
        var self = this;	
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records)) return;
        var endcall = function(data) {
             var nodeId='fyj_product_return';
            var pageParam = {
                pageType: 'form', 
                whereSql: 'fyj_product_return.fyj_return_id = ?',
                whereValue: data.fyj_return_id,
                whereType: 'string',
                showType: 'grid'
            };
            Jxstar.createNode(nodeId, pageParam);
            self.grid.getStore().reload();
		};
        //发送请求
        var params = 'funid=fyj_product_borrow_qry&eventcode=createReturn';
        for (var i = 0; i < records.length; i++) { 
            params += '&keyid='+records[i].get('v_product_borrow_det__fyj_det_id'); 
            var fyj_return_state = records[i].get('v_product_borrow_det__fyj_return_state');
            if(fyj_return_state == '2'){
                JxHint.alert(jx.project.tip93);//已归还的借出明细不允许生成归还单
                return false;
            }
        }
        Request.postRequest(params, endcall);
    }
}