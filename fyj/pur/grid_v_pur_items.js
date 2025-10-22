Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_supplier_account = Jxstar.findComboData('fyj_supplier_account');

	var cols = [
	{col:{header:'类型', width:91, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_supplier_account
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_supplier_account[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_supplier_account.length; i++) {
				if (Datafyj_supplier_account[i][0] == value)
					return Datafyj_supplier_account[i][1];
			}
		}}, field:{name:'v_pur_items__account_type',type:'string'}},
	{col:{header:'单号', width:142, sortable:true}, field:{name:'v_pur_items__fyj_in_code',type:'string'}},
	{col:{header:'供应商名称', width:136, sortable:true}, field:{name:'v_pur_items__fyj_supplier_name',type:'string'}},
	{col:{header:'订单号', width:142, sortable:true}, field:{name:'v_pur_items__fyj_order_code',type:'string'}},
	{col:{header:'来源出库单号', width:135, sortable:true}, field:{name:'v_pur_items__fyj_out_src_code',type:'string'}},
	{col:{header:'送货单号', width:163, sortable:true}, field:{name:'v_pur_items__fyj_send_code',type:'string'}},
	{col:{header:'仓库', width:100, sortable:true}, field:{name:'v_pur_items__fyj_house_name',type:'string'}},
	{col:{header:'业务员', width:100, sortable:true}, field:{name:'v_pur_items__fyj_sales_user',type:'string'}},
	{col:{header:'货品编码', width:158, sortable:true}, field:{name:'v_pur_items__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:171, sortable:true}, field:{name:'v_pur_items__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:187, sortable:true}, field:{name:'v_pur_items__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'v_pur_items__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:50, sortable:true}, field:{name:'v_pur_items__fyj_unit',type:'string'}},
	{col:{header:'数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_pur_items__fyj_in_num',type:'float'}},
	{col:{header:'单价', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_pur_items__fyj_price',type:'float'}},
	{col:{header:'金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_pur_items__fyj_money',type:'float'}},
	{col:{header:'已核销金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_pur_items__fyj_yet_money',type:'float'}},
	{col:{header:'未核销金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_pur_items__fyj_not_money',type:'float'}},
	{col:{header:'库位名称', width:100, sortable:true}, field:{name:'v_pur_items__fyj_location_name',type:'string'}},
	{col:{header:'批号', width:100, sortable:true}, field:{name:'v_pur_items__fyj_batch_code',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true}, field:{name:'v_pur_items__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'v_pur_items__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:100, sortable:true}, field:{name:'v_pur_items__fyj_edit_dept',type:'string'}},
	{col:{header:'供应商编码', width:100, sortable:true, hidden:true}, field:{name:'v_pur_items__fyj_supplier_code',type:'string'}},
	{col:{header:'库位编码', width:100, sortable:true, hidden:true}, field:{name:'v_pur_items__fyj_location_code',type:'string'}},
	{col:{header:'是否对账', width:100, sortable:true, hidden:true}, field:{name:'v_pur_items__fyj_is_account',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_pur_items__fyj_edit_userid',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_pur_items__fyj_edit_deptid',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_pur_items__fyj_det_id',type:'string'}},
	{col:{header:'仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_pur_items__fyj_house_id',type:'string'}},
	{col:{header:'入库单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_pur_items__fyj_in_id',type:'string'}},
	{col:{header:'采购订单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_pur_items__fyj_order_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_pur_items__fyj_product_id',type:'string'}},
	{col:{header:'采购明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_pur_items__fyj_order_det_id',type:'string'}},
	{col:{header:'入库库位id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_pur_items__fyj_location_id',type:'string'}},
	{col:{header:'供应商id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_pur_items__fyj_supplier_id',type:'string'}},
	{col:{header:'业务员id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_pur_items__fyj_sales_userid',type:'string'}},
	{col:{header:'来源出库单id', width:100, sortable:true, hidden:true}, field:{name:'v_pur_items__fyj_out_src_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'v_pur_items'
	};
	
	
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
		
	return new Jxstar.GridNode(config);
}