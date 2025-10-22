config.initpage = function (gridNode) {
    var grid = gridNode.page;
    var event = gridNode.event;
    event.on('afterimport', function (e, retData) {
        var e = retData.srcgrid;
        if (retData.destFunId == 'fyj_account_pay_ext_det') {
            var params = "funid=fyj_account_pay_ext_det&eventcode=updateMainAccMoney&fyj_pay_id="+e.fkValue;
            var hdcall = function(data){
                var pform = JxUtil.getParentForm(e);
                pform.findField('fyj_account_pay__fyj_actually_money').osetValue(data.fyj_actually_money);
            }
            Request.postRequest(params, hdcall);
        }else if (retData.destFunId == 'fyj_expected_pay_off_ext_det') {
            var params = "funid=fyj_expected_pay_off_ext_det&eventcode=updateMainAccMoney&fyj_off_id="+e.fkValue;
            var hdcall = function(data){
                var pform = JxUtil.getParentForm(e);
                pform.findField('fyj_expected_pay_off__fyj_toff_money').osetValue(data.fyj_actually_money);
            }
            Request.postRequest(params, hdcall);
        }
    });
}

config.eventcfg = {
    createAccount:function(){
        var self = this;	
        var records = JxUtil.getSelectRows(this.grid);
        var endcall = function(data) {
            //有生成采购单,打开采购单页面
           var nodeId='fyj_supplier_account';
            var pageParam = {
                pageType: 'grid', 
                whereSql: "fyj_supplier_account.fyj_account_id in ("+data.id+")",
                whereValue: '',
                whereType: '',
                showType: 'grid'
            };
            Jxstar.createNode(nodeId, pageParam);
            self.grid.getStore().reload();
		};
        //发送请求
        var params = 'funid=v_pur_items&eventcode=createAccount';
        for (var i = 0; i < records.length; i++) { 
            params += '&keyid='+records[i].get('v_pur_items__fyj_det_id'); 
            var fyj_is_account = records[i].get('v_pur_items__fyj_is_account');
            if(fyj_is_account == '1'){
                JxHint.alert(jx.project.tip33);//已对账的销售明细，不允许再次对账
                return false;
            }
        }
        Request.postRequest(params, endcall);
    },
    createPay: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        var endcall = function (data) {
            //有生成采购单,打开采购单页面
            var nodeId = 'fyj_account_pay';
            var pageParam = {
                pageType: 'grid',
                whereSql: "fyj_account_pay.fyj_pay_id in (" + data.id + ")",
                whereValue: '',
                whereType: '',
                showType: 'grid'
            };
            Jxstar.createNode(nodeId, pageParam);
            self.grid.getStore().reload();
        };
        //发送请求
        var params = 'funid=v_pur_items&eventcode=createPay';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('v_pur_items__fyj_det_id');
        }
        Request.postRequest(params, endcall);
    }
}

var storeNumrenderTask2 = function(val, metaData, record) {
     var fyj_in_id = record.get('v_pur_items__fyj_in_id');
     var order_type = record.get('v_pur_items__account_type');
     var type = '';
     if(order_type == '1'){
         type = '14';
     }else if (order_type == '2'){
         type = '19';
     }else if (order_type == '3'){
         type = '18';
     }else if (order_type == '4'){
         type = '12';
     }else if (order_type == '5'){
         type = '15';
     }else if (order_type == '6'){
         type = '13';
     }else if (order_type == '7'){
         type = '20';
     }
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showReport( \''+type+'\',\''+fyj_in_id+'\')">'+ val +'</a>';
     return html;
};

var storeNumrenderTask = function(val, metaData, record) {
     var fyj_order_id = record.get('v_pur_items__fyj_order_id');
     var order_type = record.get('v_pur_items__account_type');
     var type = '';
     if (order_type == '1' || order_type == '2'){
         type = '1';
     }else if (order_type == '4' || order_type == '5'){
         type = '2';
     }else if (order_type == '6' || order_type == '7'){
         type = '3';
     }
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showPurEntrustOrder( \''+type+'\',\''+fyj_order_id+'\')">'+ val +'</a>';
     return html;
};

var storeNumrenderTask3 = function(val, metaData, record) {
     var fyj_out_src_id = record.get('v_pur_items__fyj_out_src_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showOutPick( \''+fyj_out_src_id+'\',\'5\')">'+ val +'</a>';
     return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'v_pur_items__fyj_order_code') {
	   cols[i].col.renderer = storeNumrenderTask;
	}else if (cols[i].field.name == 'v_pur_items__fyj_in_code') {
	   cols[i].col.renderer = storeNumrenderTask2;
	}else if (cols[i].field.name == 'v_pur_items__fyj_out_src_code') {
	   cols[i].col.renderer = storeNumrenderTask3;
	}
}