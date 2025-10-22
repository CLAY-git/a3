config.eventcfg = { 
	revokeOrder: function(){
        var self = this; 
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records)) return;
        var hdcall = function(){
            var endcall = function(data) {
                self.grid.getStore().reload();
            };
            //发送请求
            var params = 'funid=fyj_product_pick_out&eventcode=revokeOrder';
            for (var i = 0; i < records.length; i++) { 
                params += '&keyid='+records[i].get('fyj_product_pick_out__fyj_out_id'); 
                var auditing = records[i].get('fyj_product_pick_out__fyj_auditing');
                if(auditing!='3'){
                    JxHint.alert(jx.project.notcheck);//该单据未审核，不能执行
                    return ;
                }
            }
            Request.postRequest(params, endcall);
        }
        Ext.Msg.confirm(jx.base.hint,jx.project.checktip, function(btn) {//确定撤回当前记录吗
            if (btn == 'yes') hdcall();
        });      
    },
    setInvalid: function(){
        var self = this; 
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selectone(records)) return;
        var fyj_auditing = records[0].get('fyj_product_pick_out__fyj_auditing');
        if(fyj_auditing != '0'){
            JxHint.alert(jx.project.tip109);//该单据已出库，不能执行
            return ;
        }
        var hdcall = function(){
            var endcall = function(data) {
                self.grid.getStore().reload();
            };
            //发送请求
            var params = 'funid=fyj_product_pick_out&eventcode=setInvalid&keyid='+records[0].get('fyj_product_pick_out__fyj_out_id');
            Request.postRequest(params, endcall);
        }
       	Ext.Msg.confirm(jx.base.hint,jx.project.tip110, function(btn) {//确定作废当前拣货单吗
            if (btn == 'yes') hdcall();
        }); 
    }
}

var storeNumrenderTask = function(val, metaData, record) {
     var fyj_src_type = record.get('fyj_product_pick_out__fyj_src_type');
     var fyj_src_id = record.get('fyj_product_pick_out__fyj_src_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showOutPick( \''+fyj_src_id+'\',\''+fyj_src_type+'\')">'+ val +'</a>';
     return html;
};

var storeNumrenderTask2 = function(val, metaData, record) {
     var fyj_apply_id = record.get('fyj_product_pick_out__fyj_apply_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showPickApply( \''+fyj_apply_id+'\')">'+ val +'</a>';
     return html;
};

var storeNumrenderTask3 = function(val, metaData, record) {
     var fyj_pick_id = record.get('fyj_product_pick_out__fyj_pick_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showPick( \''+fyj_pick_id+'\')">'+ val +'</a>';
     return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_product_pick_out__fyj_src_code') {
	   cols[i].col.renderer = storeNumrenderTask;
	}else if (cols[i].field.name == 'fyj_product_pick_out__fyj_apply_code') {
	   cols[i].col.renderer = storeNumrenderTask2;
	}else if (cols[i].field.name == 'fyj_product_pick_out__fyj_pick_code') {
	   cols[i].col.renderer = storeNumrenderTask3;
	}
}