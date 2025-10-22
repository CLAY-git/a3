function timeAxis(params) {
	$(".flowChart").children().remove();
    $(".flowChart").append('<div class="startNode"></div>');
    var colorArr = [];
    //给每个对象添加color属性，并赋给一个随机的颜色
  /*  for(var i=0;i<params.length;i++){
        params[i].color=getRandomColor();
    } */
	//根据完成数量判断对应的状态颜色 工序完成数量，工单数量
	var queryColor = function(process_num, work_num) {
		if (process_num < work_num && process_num > 0) {//执行中
			return "#fb8d62";
		} else if (process_num >= work_num ) {//执行完成
			return "#61d4b3";
		}else if (process_num <= 0 ) {//未开始
			return "#fdd365";
		}
	}
    for(var i=0;i<params.length;i++){
        $(".flowChart").append('<div class="oneNode" dataid='+params[i].process_id+'>' +
            '        <div class="solid"></div>' +
            '        <div class="check" dataid='+params[i].process_id+' style="background:'+queryColor(parseFloat(params[i].process_num),parseFloat(params[i].work_num)).colorRgba()+';border-color: '+queryColor(parseFloat(params[i].process_num),parseFloat(params[i].work_num))+' ">'+params[i].process_name+'</div>' +
            '        <div class="tag-boder"></div>' +
            '        <div class="NodeDetail" data-title="完成数量:'+params[i].process_num+'">' +
            '            <div class="NodeDetail-content dot">完成数量:'+params[i].process_num+'</div>' +
            '        </div>' +
            '    </div>'
        );
    }
    $(".flowChart").append('<div class="endNode"></div>');
    $(".flowChart .oneNode:even").addClass('upNode');
    $(".flowChart .oneNode:odd").addClass('bottomNode');
    //$('.dot').dotdotdot();
}
//处理颜色
var reg = /^#([0-9a-fA-f]{3}|[0-9a-fA-f]{6})$/;
String.prototype.colorRgba = function(){
    var sColor = this.toLowerCase();
    if(sColor && reg.test(sColor)){
        if(sColor.length === 4){
            var sColorNew = "#";
            for(var i=1; i<4; i+=1){
                sColorNew += sColor.slice(i,i+1).concat(sColor.slice(i,i+1));
            }
            sColor = sColorNew;
        }
        //处理六位的颜色值
        var sColorChange = [];
        for(var i=1; i<7; i+=2){
            sColorChange.push(parseInt("0x"+sColor.slice(i,i+2)));
        }
        return "rgba(" + sColorChange.join(",") + ",0.8)";
    }else{
        return sColor;
    }
};

